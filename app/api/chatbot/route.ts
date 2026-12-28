import { NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"
import faq from "@/data/faq.json"

const GEMINI_API_KEY = process.env.GEMINI_API_KEY

// ======================
// GREETING
// ======================

function isGreeting(message: string) {
  const greetings = [
    "halo",
    "hai",
    "hi",
    "pagi",
    "siang",
    "sore",
    "malam",
    "selamat pagi",
    "selamat siang",
    "selamat sore",
  ]

  return greetings.some((g) => message.includes(g))
}

// ======================
// FAQ SEARCH
// ======================

function searchFAQ(message: string) {
  const msg = message.toLowerCase()

  for (const item of faq as any[]) {
    for (const keyword of item.keywords) {
      if (msg.includes(keyword)) {
        return item.answer
      }
    }
  }

  return null
}

// ======================
// MENU SHORTCUT
// ======================

function menuShortcut(message: string) {
  switch (message.trim()) {
    case "1":
      return "Silakan ketik: cek tagihan diikuti nomor pelanggan.\nContoh: cek tagihan 123456"

    case "2":
      return "Pembayaran PDAM dapat dilakukan melalui:\nQRIS\nTransfer Bank\nMinimarket\nE-Wallet"

    case "3":
      return "Tarif air PDAM rumah tangga mulai sekitar Rp 4.500 per m³."

    case "4":
      return "Untuk laporan kebocoran pipa atau gangguan air silakan hubungi call center 121."

    case "5":
      return "PDAM adalah perusahaan daerah yang menyediakan layanan air bersih bagi masyarakat."

    case "6":
      return "Customer service PDAM dapat dihubungi di nomor 121."

    default:
      return null
  }
}

// ======================
// API
// ======================

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json()

    if (!message) {
      return NextResponse.json({ reply: "Pesan kosong." })
    }

    const msg = message.toLowerCase()

    // ======================
    // GREETING
    // ======================

    if (isGreeting(msg)) {
      return NextResponse.json({
        reply: `Halo Sayang👋 Saya Si Tirta, asisten virtual PDAM.

Silakan pilih layanan berikut:

1️⃣ Cek Tagihan Air
2️⃣ Cara Pembayaran
3️⃣ Tarif Air PDAM
4️⃣ Laporan Gangguan / Kebocoran
5️⃣ Informasi PDAM
6️⃣ Customer Service

Ketik nomor menu atau pertanyaan Anda.`,
      })
    }

    // ======================
    // MENU SHORTCUT
    // ======================

    const shortcut = menuShortcut(msg)

    if (shortcut) {
      return NextResponse.json({ reply: shortcut })
    }

    // ======================
    // FAQ DATASET
    // ======================

    const faqAnswer = searchFAQ(msg)

    if (faqAnswer) {
      return NextResponse.json({ reply: faqAnswer })
    }

    // ======================
    // CEK TAGIHAN SUPABASE
    // ======================

    const tagihanMatch = msg.match(/cek tagihan (\d+)/i)

    if (tagihanMatch) {
      const nomor = tagihanMatch[1]

      const { data, error } = await supabase
        .from("billing")
        .select("*")
        .eq("customer_number", nomor)
        .single()

      if (error || !data) {
        return NextResponse.json({
          reply: "Nomor pelanggan tidak ditemukan.",
        })
      }

      return NextResponse.json({
        reply: `Tagihan Anda:

Nama: ${data.customer_name}
Periode: ${data.month}
Pemakaian: ${data.usage} m³
Total: Rp ${data.amount}
Status: ${data.status}`,
      })
    }

    // ======================
    // GEMINI AI
    // ======================

    if (GEMINI_API_KEY) {
      const aiResponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Anda adalah Si Tirta, chatbot PDAM. Jawab pertanyaan pelanggan berikut dengan ramah dan jelas:\n\n${message}`,
                  },
                ],
              },
            ],
          }),
        }
      )

      const aiData = await aiResponse.json()

      const reply =
        aiData?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Maaf saya belum dapat menjawab pertanyaan tersebut."

      return NextResponse.json({ reply })
    }

    return NextResponse.json({
      reply: "Maaf AI tidak tersedia saat ini.",
    })
  } catch (err) {
    console.error("Chatbot Error:", err)

    return NextResponse.json({
      reply: "Terjadi kesalahan sistem.",
    })
  }
}