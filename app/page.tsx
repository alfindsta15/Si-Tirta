'use client'

import Navbar from '@/components/navbar'
import Link from 'next/link'
import { ArrowRight, MessageCircle, Zap, Shield, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ChatbotWidget from '@/components/chatbot-widget'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="pt-16 min-h-screen bg-gradient-to-b from-white to-secondary dark:from-slate-950 dark:to-slate-900">

        {/* HERO */}
        <section className="max-w-7xl mx-auto px-6 py-20">

          <div className="grid md:grid-cols-2 gap-10 items-center">

            {/* TEXT */}
            <motion.div
              initial={{ opacity:0, x:-20 }}
              animate={{ opacity:1, x:0 }}
              transition={{ duration:0.5 }}
              className="space-y-6"
            >

              <p className="text-primary font-semibold text-sm uppercase tracking-wide">
                Sistem Pembayaran Air Digital
              </p>

              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Kelola Tagihan Air
                <span className="block text-primary">
                  Lebih Mudah
                </span>
              </h1>

              <p className="text-muted-foreground max-w-md">
                Cek tagihan, bayar online, dan kelola penggunaan air Anda
                dengan cepat melalui platform PDAM Digital.
              </p>

              <div className="flex flex-wrap gap-4">

                <Link href="/cek-tagihan">
                  <Button size="lg">
                    Cek Tagihan
                    <ArrowRight className="ml-2 w-4 h-4"/>
                  </Button>
                </Link>

                <Link href="#chatbot">
                  <Button size="lg" variant="outline">
                    <MessageCircle className="mr-2 w-4 h-4"/>
                    Tanya Si Tirta
                  </Button>
                </Link>

              </div>

              {/* STATS */}
              <div className="flex gap-8 pt-4 text-sm">

                <div>
                  <p className="text-xl font-bold">100K+</p>
                  <p className="text-muted-foreground">Pelanggan</p>
                </div>

                <div>
                  <p className="text-xl font-bold">24/7</p>
                  <p className="text-muted-foreground">Support</p>
                </div>

                <div>
                  <p className="text-xl font-bold">99.9%</p>
                  <p className="text-muted-foreground">Uptime</p>
                </div>

              </div>

            </motion.div>


            {/* HERO CARD */}
            <motion.div
              initial={{ opacity:0, y:20 }}
              animate={{ opacity:1, y:0 }}
              transition={{ duration:0.5, delay:0.2 }}
            >

              <div className="border rounded-xl p-6 bg-card shadow-sm">

                <h3 className="font-semibold mb-3">
                  Cek Tagihan Cepat
                </h3>

                <p className="text-sm text-muted-foreground mb-4">
                  Masukkan nomor pelanggan untuk melihat tagihan Anda.
                </p>

                <Link href="/cek-tagihan">
                  <Button className="w-full">
                    Mulai Sekarang
                  </Button>
                </Link>

              </div>

            </motion.div>

          </div>
        </section>


        {/* FEATURES */}
        <section className="max-w-7xl mx-auto px-6 py-20">

          <div className="text-center mb-12">

            <h2 className="text-3xl font-bold mb-2">
              Fitur Unggulan
            </h2>

            <p className="text-muted-foreground">
              Semua layanan PDAM dalam satu platform
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {[
              {
                icon:<Zap className="w-5 h-5 text-primary"/>,
                title:'Cek Tagihan Instan',
                desc:'Lihat detail tagihan air secara real-time.'
              },

              {
                icon:<Shield className="w-5 h-5 text-primary"/>,
                title:'Pembayaran Aman',
                desc:'Pembayaran QRIS dan transfer bank.'
              },

              {
                icon:<TrendingUp className="w-5 h-5 text-primary"/>,
                title:'Catat Meteran',
                desc:'Upload foto meteran air setiap bulan.'
              }

            ].map((feature,i)=>(

              <motion.div
                key={i}
                whileHover={{ y:-4 }}
                className="border rounded-xl p-6 bg-card hover:shadow-md transition"
              >

                <div className="mb-3">
                  {feature.icon}
                </div>

                <h3 className="font-semibold mb-1">
                  {feature.title}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {feature.desc}
                </p>

              </motion.div>

            ))}

          </div>

        </section>


        {/* CHATBOT */}
        <section id="chatbot" className="max-w-7xl mx-auto px-6 py-20">

          <div className="text-center mb-10">

            <h2 className="text-3xl font-bold mb-2">
              Butuh Bantuan?
            </h2>

            <p className="text-muted-foreground">
              Si Tirta siap membantu Anda 24 jam
            </p>

          </div>

          <ChatbotWidget/>

        </section>


        {/* FOOTER */}
        <footer className="border-t py-8 text-center text-sm text-muted-foreground">
          © 2026 PDAM Digital
        </footer>

      </main>
    </>
  )
}