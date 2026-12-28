import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const { customerId, month } = await request.json();

    if (!customerId || !month) {
      return NextResponse.json(
        { error: 'Customer ID and month are required' },
        { status: 400 }
      );
    }

    // Get customer data
    const { data: customer, error: customerError } = await supabase
      .from('customers')
      .select('*')
      .eq('customer_id', customerId)
      .single();

    if (customerError || !customer) {
      return NextResponse.json(
        { error: 'Customer not found' },
        { status: 404 }
      );
    }

    // Get billing data for the specified month
    const { data: billing, error: billingError } = await supabase
      .from('billing')
      .select('*')
      .eq('customer_id', customer.id)
      .eq('billing_month', month)
      .single();

    if (billingError || !billing) {
      return NextResponse.json(
        { error: 'Billing data not found for the specified month' },
        { status: 404 }
      );
    }

    // Return combined data
    return NextResponse.json({
      success: true,
      data: {
        customer: {
          id: customer.id,
          customerId: customer.customer_id,
          name: customer.name,
          address: customer.address,
          city: customer.city,
          phone: customer.phone,
          email: customer.email
        },
        billing: {
          id: billing.id,
          month: billing.billing_month,
          previousMeter: billing.previous_meter,
          currentMeter: billing.current_meter,
          usage: billing.usage_m3,
          tariffPerM3: billing.tariff_per_m3,
          totalAmount: billing.total_amount,
          status: billing.status,
          dueDate: billing.due_date,
          notes: billing.notes
        }
      }
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to check billing' },
      { status: 500 }
    );
  }
}
