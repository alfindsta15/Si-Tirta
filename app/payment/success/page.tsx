'use client'

import { useSearchParams } from 'next/navigation'
import Navbar from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { CheckCircle2, FileText, Home } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function PaymentSuccess() {
  const searchParams = useSearchParams()
  const transactionId = searchParams?.get('transactionId')
  const invoiceNumber = searchParams?.get('invoiceNumber')

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gradient-to-b from-white to-secondary dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Success Animation */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 15 }}
            className="flex justify-center mb-8"
          >
            <div className="relative w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg">
              <CheckCircle2 className="w-12 h-12 text-white" />
            </div>
          </motion.div>

          {/* Success Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center space-y-4 mb-12"
          >
            <h1 className="text-4xl font-bold text-foreground">Pembayaran Berhasil!</h1>
            <p className="text-xl text-muted-foreground">Terima kasih telah melakukan pembayaran. Tagihan Anda telah lunas.</p>
          </motion.div>

          {/* Success Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6 mb-12"
          >
            <Card className="p-8 border border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/30">
              <h2 className="text-lg font-bold text-foreground mb-4">Detail Transaksi</h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-border">
                  <span className="text-muted-foreground">Nomor Invoice</span>
                  <span className="font-mono font-semibold text-foreground">{invoiceNumber}</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-border">
                  <span className="text-muted-foreground">ID Transaksi</span>
                  <span className="font-mono font-semibold text-foreground text-sm">{transactionId?.slice(0, 20)}...</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Waktu Pembayaran</span>
                  <span className="font-semibold text-foreground">{new Date().toLocaleString('id-ID')}</span>
                </div>
              </div>
            </Card>

            {/* Next Steps */}
            <Card className="p-8 border border-border">
              <h2 className="text-lg font-bold text-foreground mb-4">Langkah Selanjutnya</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold">1</div>
                  <div>
                    <p className="font-semibold text-foreground">Invoice Sudah Siap</p>
                    <p className="text-sm text-muted-foreground">Invoice digital Anda telah dibuat dan tersimpan di akun Anda</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold">2</div>
                  <div>
                    <p className="font-semibold text-foreground">Konfirmasi Email</p>
                    <p className="text-sm text-muted-foreground">Kami akan mengirimkan konfirmasi pembayaran ke email Anda</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold">3</div>
                  <div>
                    <p className="font-semibold text-foreground">Cek Tagihan Lagi</p>
                    <p className="text-sm text-muted-foreground">Status tagihan akan berubah menjadi LUNAS dalam sistem kami</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Info Box */}
            <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
              <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Informasi Penting</h3>
              <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
                <li>✓ Simpan nomor invoice untuk keperluan administrasi</li>
                <li>✓ Invoice dapat diunduh kapan saja dari akun Anda</li>
                <li>✓ Jika ada pertanyaan, hubungi customer service kami di 121</li>
              </ul>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link href={`/invoice?transactionId=${transactionId}`} className="flex-1">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-semibold rounded-lg">
                <FileText className="mr-2 h-5 w-5" />
                Lihat Invoice
              </Button>
            </Link>
            <Link href="/cek-tagihan" className="flex-1">
              <Button variant="outline" className="w-full py-6 text-lg font-semibold rounded-lg">
                Cek Tagihan Lagi
              </Button>
            </Link>
            <Link href="/" className="flex-1">
              <Button variant="outline" className="w-full py-6 text-lg font-semibold rounded-lg">
                <Home className="mr-2 h-5 w-5" />
                Beranda
              </Button>
            </Link>
          </motion.div>
        </div>
      </main>
    </>
  )
}
