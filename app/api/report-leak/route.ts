import { NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function POST(req:NextRequest){

const {name,location,description}=await req.json()

const {error}=await supabase
.from("reports")
.insert({
name,
location,
description,
status:"open"
})

if(error){

return NextResponse.json({
message:"Gagal mengirim laporan"
})

}

return NextResponse.json({
message:"Laporan kebocoran berhasil dikirim"
})

}