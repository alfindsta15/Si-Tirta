import { NextResponse } from "next/server";
import midtransClient from "midtrans-client";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    console.log("=== REQUEST BODY ===");
    console.log(body);

    console.log("=== SERVER KEY ===");
    console.log(process.env.MIDTRANS_SERVER_KEY);

    if (!process.env.MIDTRANS_SERVER_KEY) {
      throw new Error("MIDTRANS_SERVER_KEY is undefined");
    }

    const snap = new midtransClient.Snap({
      isProduction: false,
      serverKey: process.env.MIDTRANS_SERVER_KEY,
    });

    const parameter = {
      transaction_details: {
        order_id: "INV-" + Date.now(),
        gross_amount: Number(body.amount),
      },
      customer_details: {
        first_name: body.customer?.name || "Customer",
        email: body.customer?.email || "customer@email.com",
        phone: body.customer?.phone || "08123456789",
      },
    };

    console.log("=== MIDTRANS PARAM ===");
    console.log(parameter);

    const transaction = await snap.createTransaction(parameter);

    console.log("=== MIDTRANS SUCCESS ===");
    console.log(transaction);

    return NextResponse.json(transaction);

  } catch (error: any) {
    console.error("=== MIDTRANS FULL ERROR ===");
    console.error(error);

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}