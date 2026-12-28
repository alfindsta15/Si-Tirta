import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import Papa from 'papaparse';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    const table = formData.get('table') as string;

    if (!file || !table) {
      return NextResponse.json(
        { error: 'File and table name are required' },
        { status: 400 }
      );
    }

    const text = await file.text();
    
    return new Promise((resolve) => {
      Papa.parse(text, {
        header: true,
        complete: async (results) => {
          try {
            const data = results.data.filter(
              (row: any) => Object.values(row).some(val => val !== '')
            );

            if (data.length === 0) {
              return resolve(
                NextResponse.json(
                  { error: 'No valid data in file' },
                  { status: 400 }
                )
              );
            }

            // Process data based on table type
            if (table === 'customers') {
              const { error } = await supabase
                .from('customers')
                .insert(data);
              
              if (error) throw error;
              
              resolve(
                NextResponse.json({
                  success: true,
                  message: `${data.length} customers imported successfully`,
                  count: data.length
                })
              );
            } else if (table === 'billing') {
              // Transform billing data to match schema
              const transformedData = await Promise.all(
                data.map(async (row: any) => {
                  const { data: customer } = await supabase
                    .from('customers')
                    .select('id')
                    .eq('customer_id', row.customer_id)
                    .single();

                  return {
                    customer_id: customer?.id,
                    billing_month: row.billing_month,
                    previous_meter: parseFloat(row.previous_meter),
                    current_meter: parseFloat(row.current_meter),
                    usage_m3: parseFloat(row.usage_m3),
                    tariff_per_m3: parseFloat(row.tariff_per_m3),
                    total_amount: parseFloat(row.total_amount),
                    status: row.status,
                    due_date: new Date(`${row.billing_month}-25`).toISOString(),
                    notes: row.notes
                  };
                })
              );

              const { error } = await supabase
                .from('billing')
                .insert(transformedData);
              
              if (error) throw error;

              resolve(
                NextResponse.json({
                  success: true,
                  message: `${data.length} billing records imported successfully`,
                  count: data.length
                })
              );
            } else if (table === 'faq') {
              const { error } = await supabase
                .from('faq')
                .insert(data);
              
              if (error) throw error;

              resolve(
                NextResponse.json({
                  success: true,
                  message: `${data.length} FAQ entries imported successfully`,
                  count: data.length
                })
              );
            } else {
              resolve(
                NextResponse.json(
                  { error: 'Invalid table name' },
                  { status: 400 }
                )
              );
            }
          } catch (error: any) {
            resolve(
              NextResponse.json(
                { error: error.message || 'Import failed' },
                { status: 500 }
              )
            );
          }
        },
        error: (error: any) => {
          resolve(
            NextResponse.json(
              { error: `CSV parsing failed: ${error.message}` },
              { status: 400 }
            )
          );
        }
      });
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Import failed' },
      { status: 500 }
    );
  }
}
