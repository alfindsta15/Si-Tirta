'use client'

import { useState, useEffect } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Navbar from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Loader2, AlertCircle, QrCode, Banknote, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

declare global {
  interface Window {
    snap?: {
      pay: (token: string, callbacks: any) => void
      embed: (token: string, options: any) => void
    }
  }
}

export default function Payment() {
  const searchParams = useSearchParams()
  const router = useRouter()
  
  const billingId = searchParams?.get('billingId')
  const customerId = searchParams?.get('customerId')
  const amount = searchParams?.get('amount')
  const paymentMethod = searchParams?.get('method') || 'qris'

  const [loading, setLoading] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')
  const [token, setToken] = useState('')
  const [selectedMethod, setSelectedMethod] = useState(paymentMethod)

  useEffect(() => {
    // Load Midtrans SDK
    const script = document.createElement('script')
    script.src = 'https://app.sandbox.midtrans.com/snap/snap.js'
    script.setAttribute('data-client-key', process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || '')
    script.async = true
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  const createPaymentTransaction = async () => {
    if (!billingId || !customerId || !amount) {
      setError('Data pembayaran tidak lengkap')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/payment/create-transaction', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
  amount: parseFloat(amount),
  payment_method: selectedMethod, // 🔥 samakan dengan backend
}),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Gagal membuat transaksi pembayaran')
      }

      const data = await response.json()
console.log("MIDTRANS RESPONSE:", data)

setToken(data.token)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  const handlePayment = () => {
    if (!token || !window.snap) {
      setError('Snap payment gateway tidak tersedia')
      return
    }

    setProcessing(true)

    window.snap.pay(token, {
      onSuccess: (result: any) => {
        console.log('Payment success:', result)
        setProcessing(false)
        // Redirect to success page
        router.push(`/payment/success?transactionId=${result.transaction_id}&invoiceNumber=${result.order_id}`)
      },
      onPending: (result: any) => {
        console.log('Payment pending:', result)
        setProcessing(false)
        // Redirect to pending page
        router.push(`/payment/pending?transactionId=${result.transaction_id}`)
      },
      onError: (result: any) => {
        console.log('Payment error:', result)
        setProcessing(false)
        setError('Pembayaran gagal. Silakan coba lagi.')
      },
      onClose: () => {
        console.log('Payment popup closed')
        setProcessing(false)
      },
    })
  }

  if (!billingId || !customerId || !amount) {
    return (
      <>
        <Navbar />
        <main className="pt-16 min-h-screen bg-gradient-to-b from-white to-secondary dark:from-slate-950 dark:to-slate-900">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <Card className="p-8 border border-destructive/30 bg-destructive/5">
              <div className="flex gap-4">
                <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-lg font-bold text-destructive mb-2">Data Tidak Lengkap</h2>
                  <p className="text-sm text-destructive/80 mb-4">
                    Silakan cek tagihan terlebih dahulu sebelum melakukan pembayaran.
                  </p>
                  <Link href="/cek-tagihan">
                    <Button>Kembali ke Cek Tagihan</Button>
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </main>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gradient-to-b from-white to-secondary dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Page Header */}
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-4xl font-bold text-foreground">Pembayaran Tagihan Air</h1>
            <p className="text-lg text-muted-foreground">Pilih metode pembayaran yang sesuai dengan kemudahan Anda</p>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 mb-8 flex items-start gap-3"
            >
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-destructive">Kesalahan</h3>
                <p className="text-sm text-destructive/80">{error}</p>
              </div>
            </motion.div>
          )}

          <div className="grid md:grid-cols-3 gap-6">
            {/* Amount Summary Card */}
            <Card className="md:col-span-1 p-8 bg-gradient-to-br from-primary to-primary/70 text-white shadow-lg sticky top-20">
              <h2 className="text-sm font-semibold opacity-75 mb-2">Total Pembayaran</h2>
              <p className="text-4xl font-bold mb-8">Rp {parseFloat(amount).toLocaleString('id-ID')}</p>
              
              <div className="space-y-4 pt-6 border-t border-white/20">
                <div>
                  <p className="text-xs opacity-75">Nomor Invoice</p>
                  <p className="font-mono text-sm">Dibuat setelah pembayaran</p>
                </div>
                <div>
                  <p className="text-xs opacity-75">Status</p>
                  <p className="font-semibold text-sm">Menunggu Pembayaran</p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/20 text-sm">
                <p className="opacity-75">Transaksi Anda dilindungi dengan enkripsi tingkat bank</p>
              </div>
            </Card>

            {/* Payment Methods */}
            <div className="md:col-span-2 space-y-6">
              {/* QRIS Method */}
              <Card className={`p-8 border-2 cursor-pointer transition-all duration-200 ${
                selectedMethod === 'qris' 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => setSelectedMethod('qris')}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-1 ${
                    selectedMethod === 'qris' 
                      ? 'border-primary bg-primary' 
                      : 'border-border'
                  }`}>
                    {selectedMethod === 'qris' && (
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <QrCode className="w-5 h-5 text-primary" />
                      <h3 className="text-lg font-bold">QRIS</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Scan kode QR dengan aplikasi e-wallet atau mobile banking Anda. Cara tercepat dan teraman.
                    </p>
                    <div className="space-y-2 text-sm">
                      <p className="text-muted-foreground">Metode yang tersedia:</p>
                      <p className="font-semibold text-foreground">GCash, GoPay, OVO, DANA, Dana Wallet, dan e-wallet lainnya</p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Bank Transfer Method */}
              <Card className={`p-8 border-2 cursor-pointer transition-all duration-200 ${
                selectedMethod === 'bank_transfer' 
                  ? 'border-primary bg-primary/5' 
                  : 'border-border hover:border-primary/50'
              }`}
              onClick={() => setSelectedMethod('bank_transfer')}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-1 ${
                    selectedMethod === 'bank_transfer' 
                      ? 'border-primary bg-primary' 
                      : 'border-border'
                  }`}>
                    {selectedMethod === 'bank_transfer' && (
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Banknote className="w-5 h-5 text-primary" />
                      <h3 className="text-lg font-bold">Transfer Bank</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Transfer langsung dari rekening bank Anda ke rekening PDAM. Simpel dan terpercaya.
                    </p>
                    <div className="space-y-3 text-sm bg-secondary/50 rounded-lg p-4 mt-4">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Rekening PDAM:</span>
                        <span className="font-semibold">1234567890</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Bank:</span>
                        <span className="font-semibold">Bank Indonesia</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Atas Nama:</span>
                        <span className="font-semibold">PDAM Kota</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Action Buttons */}
              {!token ? (
                <Button
                  onClick={createPaymentTransaction}
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-semibold rounded-lg"
                >
                  {loading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                  {loading ? 'Memproses...' : 'Lanjutkan ke Pembayaran'}
                </Button>
              ) : (
                <Button
                  onClick={handlePayment}
                  disabled={processing}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-semibold rounded-lg"
                >
                  {processing && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                  {processing ? 'Membuka Metode Pembayaran...' : 'Bayar Sekarang'}
                </Button>
              )}

              <Link href="/cek-tagihan">
                <Button variant="outline" className="w-full py-6 text-lg font-semibold">
                  Kembali
                </Button>
              </Link>
            </div>
          </div>

          {/* Security Info */}
          <div className="mt-12 p-6 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg">
            <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Keamanan Transaksi Anda</h3>
            <ul className="text-sm text-blue-800 dark:text-blue-400 space-y-1">
              <li>✓ Enkripsi SSL 256-bit untuk semua data</li>
              <li>✓ Verifikasi OTP (One-Time Password) untuk keamanan tambahan</li>
              <li>✓ Transaksi diproses melalui gateway pembayaran berlisensi</li>
              <li>✓ Data pribadi Anda tidak akan pernah dibagikan ke pihak ketiga</li>
            </ul>
          </div>
        </div>
      </main>
    </>
  )
}
