import { NextResponse } from "next/server";
import midtransClient from "midtrans-client";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const snap = new midtransClient.Snap({
      isProduction: false,
      serverKey: process.env.MIDTRANS_SERVER_KEY!,
    });

    const orderId = "INV-" + Date.now();

    const parameter = {
      transaction_details: {
        order_id: orderId,
        gross_amount: Number(body.amount),
      },
      enabled_payments: [body.payment_method || "qris"],
    };

    const transaction = await snap.createTransaction(parameter);

    // 🔥 SIMPAN KE DATABASE
    await supabase.from("transactions").insert({
      invoice_number: orderId,
      billing_id: body.billingId,
      amount: Number(body.amount),
      status: "pending",
      payment_method: body.payment_method,
    });

    return NextResponse.json({
      token: transaction.token,
      order_id: orderId,
    });

  } catch (error: any) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}