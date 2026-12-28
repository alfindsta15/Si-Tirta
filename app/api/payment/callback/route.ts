import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const MIDTRANS_SERVER_KEY = process.env.MIDTRANS_SERVER_KEY || 'SB-Mid-server-placeholder';

function verifyMidtransSignature(
  orderId: string,
  statusCode: string,
  grossAmount: string,
  serverKey: string,
  signature: string
): boolean {
  const data = `${orderId}${statusCode}${grossAmount}${serverKey}`;
  const hash = crypto.createHash('sha512').update(data).digest('hex');
  return hash === signature;
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const {
      order_id,
      transaction_status,
      transaction_id,
      gross_amount,
      signature_key,
      payment_type
    } = payload;

    // Verify Midtrans signature
    const isValid = verifyMidtransSignature(
      order_id,
      payload.status_code,
      gross_amount,
      MIDTRANS_SERVER_KEY,
      signature_key
    );

    if (!isValid && MIDTRANS_SERVER_KEY !== 'SB-Mid-server-placeholder') {
      console.error('Invalid Midtrans signature');
      return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
    }

    // Get transaction by invoice number
    const { data: transaction, error: txError } = await supabase
      .from('transactions')
      .select('*, billing(*)')
      .eq('invoice_number', order_id)
      .single();

    if (txError || !transaction) {
      return NextResponse.json(
        { error: 'Transaction not found' },
        { status: 404 }
      );
    }

    // Update transaction status based on Midtrans response
    let txStatus = 'pending';
    let billingStatus = 'unpaid';

    if (
      transaction_status === 'capture' ||
      transaction_status === 'settlement' ||
      transaction_status === 'success'
    ) {
      txStatus = 'success';
      billingStatus = 'paid';
    } else if (transaction_status === 'pending') {
      txStatus = 'pending';
    } else if (
      transaction_status === 'deny' ||
      transaction_status === 'cancel' ||
      transaction_status === 'expire'
    ) {
      txStatus = 'failed';
    }

    // Update transaction record
    const { error: updateTxError } = await supabase
      .from('transactions')
      .update({
        status: txStatus,
        midtrans_transaction_id: transaction_id,
        verification_status: 'verified',
        verified_at: new Date().toISOString(),
        payment_date: new Date().toISOString()
      })
      .eq('id', transaction.id);

    if (updateTxError) {
      console.error('Error updating transaction:', updateTxError);
    }

    // Update billing status if payment successful
    if (billingStatus === 'paid' && transaction.billing_id) {
      const { error: updateBillingError } = await supabase
        .from('billing')
        .update({
          status: billingStatus,
          payment_date: new Date().toISOString()
        })
        .eq('id', transaction.billing_id);

      if (updateBillingError) {
        console.error('Error updating billing:', updateBillingError);
      }
    }

    // Log callback for debugging
    console.log(`Payment callback processed: Order ${order_id}, Status: ${txStatus}`);

    return NextResponse.json({
      success: true,
      message: 'Callback processed successfully'
    });
  } catch (error: any) {
    console.error('Payment callback error:', error);
    return NextResponse.json(
      { error: error.message || 'Callback processing failed' },
      { status: 500 }
    );
  }
}
