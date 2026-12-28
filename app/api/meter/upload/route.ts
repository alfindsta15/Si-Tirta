import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import path from 'path';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('photo') as File;
    const customerId = formData.get('customerId') as string;
    const meterValue = formData.get('meterValue') as string;

    if (!file || !customerId || !meterValue) {
      return NextResponse.json(
        { error: 'Photo, customerId, and meterValue are required' },
        { status: 400 }
      );
    }

    // Validate file is image
    if (!file.type.startsWith('image/')) {
      return NextResponse.json(
        { error: 'File must be an image' },
        { status: 400 }
      );
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: 'File size must be less than 5MB' },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const buffer = await file.arrayBuffer();

    // Generate unique filename
    const timestamp = Date.now();
    const ext = path.extname(file.name);
    const filename = `meter-${customerId}-${timestamp}${ext}`;
    const storagePath = `meter-readings/${customerId}/${filename}`;

    // Upload to Supabase Storage
    const { error: uploadError, data: uploadData } = await supabase.storage
      .from('meter-readings')
      .upload(storagePath, buffer, {
        contentType: file.type,
        upsert: false
      });

    if (uploadError) {
      console.error('Upload error:', uploadError);
      return NextResponse.json(
        { error: 'Failed to upload photo' },
        { status: 500 }
      );
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('meter-readings')
      .getPublicUrl(storagePath);

    // Get customer ID from UUID
    const { data: customer, error: customerError } = await supabase
      .from('customers')
      .select('id')
      .eq('customer_id', customerId)
      .single();

    if (customerError || !customer) {
      // Clean up uploaded file
      await supabase.storage.from('meter-readings').remove([storagePath]);
      
      return NextResponse.json(
        { error: 'Customer not found' },
        { status: 404 }
      );
    }

    // Create meter reading record
    const { data: meterReading, error: insertError } = await supabase
      .from('meter_readings')
      .insert({
        customer_id: customer.id,
        meter_value: parseFloat(meterValue),
        photo_url: publicUrl,
        photo_storage_path: storagePath,
        reading_date: new Date().toISOString(),
        status: 'pending'
      })
      .select()
      .single();

    if (insertError) {
      // Clean up uploaded file
      await supabase.storage.from('meter-readings').remove([storagePath]);
      
      console.error('Insert error:', insertError);
      return NextResponse.json(
        { error: 'Failed to create meter reading record' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Meter reading uploaded successfully',
      data: {
        meterReadingId: meterReading.id,
        status: meterReading.status,
        photoUrl: publicUrl
      }
    });
  } catch (error: any) {
    console.error('Meter upload error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to upload meter reading' },
      { status: 500 }
    );
  }
}
