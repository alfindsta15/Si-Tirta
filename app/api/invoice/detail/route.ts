import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(req: NextRequest) {
  const transactionId = req.nextUrl.searchParams.get("transactionId");

  if (!transactionId) {
    return NextResponse.json(
      { error: "Transaction ID required" },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("transactions")
    .select("*")
    .eq("id", transactionId)   // ✅ FIX DI SINI
    .maybeSingle();

  if (error || !data) {
    return NextResponse.json(
      { error: "Invoice not found" },
      { status: 404 }
    );
  }
console.log("TRANSACTION ID:", transactionId)
console.log("DATA DB:", data)
console.log("ERROR DB:", error)

  return NextResponse.json(data);
}