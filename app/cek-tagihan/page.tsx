'use client'

import { useState } from 'react'
import Navbar from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Loader2, AlertCircle, CheckCircle2, Clock } from 'lucide-react'
import Link from 'next/link'
import { motion } from 'framer-motion'

interface BillingData {
  customer: {
    id: string
    customerId: string
    name: string
    address: string
    city: string
    phone: string
    email: string
  }
  billing: {
    id: string
    month: string
    previousMeter: number
    currentMeter: number
    usage: number
    tariffPerM3: number
    totalAmount: number
    status: 'paid' | 'unpaid'
    dueDate: string
    notes: string
  }
}

export default function CekTagihan() {
  const [customerId, setCustomerId] = useState('')
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7))
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState<BillingData | null>(null)
  const [error, setError] = useState('')

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setData(null)

    try {
      const response = await fetch('/api/billing/check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerId,
          month,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Gagal mengambil data tagihan')
      }

      const result = await response.json()
      setData(result.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gradient-to-b from-white to-secondary dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Page Header */}
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-4xl font-bold text-foreground">Cek Tagihan Air</h1>
            <p className="text-lg text-muted-foreground">Masukkan nomor pelanggan dan pilih bulan untuk melihat detail tagihan Anda</p>
          </div>

          {/* Form Section */}
          <Card className="p-8 mb-8 border border-border shadow-lg">
            <form onSubmit={handleCheck} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="customerId" className="block text-sm font-semibold text-foreground">
                    Nomor Pelanggan (ID)
                  </label>
                  <Input
                    id="customerId"
                    type="text"
                    placeholder="Contoh: PDM001"
                    value={customerId}
                    onChange={(e) => setCustomerId(e.target.value.toUpperCase())}
                    disabled={loading}
                    className="text-lg"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="month" className="block text-sm font-semibold text-foreground">
                    Bulan Tagihan
                  </label>
                  <Input
                    id="month"
                    type="month"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    disabled={loading}
                    className="text-lg"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={loading || !customerId}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-semibold rounded-lg"
              >
                {loading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                {loading ? 'Mengambil Data...' : 'Cek Tagihan'}
              </Button>
            </form>
          </Card>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 mb-8 flex items-start gap-3"
            >
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-destructive">Gagal Mengambil Data</h3>
                <p className="text-sm text-destructive/80">{error}</p>
              </div>
            </motion.div>
          )}

          {/* Results */}
          {data && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Status Badge */}
              <div className="flex justify-center">
                {data.billing.status === 'paid' ? (
                  <div className="bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-full px-6 py-3 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-green-700 dark:text-green-400">TAGIHAN LUNAS</span>
                  </div>
                ) : (
                  <div className="bg-yellow-50 dark:bg-yellow-950/30 border border-yellow-200 dark:border-yellow-800 rounded-full px-6 py-3 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-yellow-600" />
                    <span className="font-semibold text-yellow-700 dark:text-yellow-400">BELUM LUNAS</span>
                  </div>
                )}
              </div>

              {/* Customer Info */}
              <Card className="p-8 border border-border">
                <h2 className="text-2xl font-bold mb-6 text-foreground">Informasi Pelanggan</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Nama Pelanggan</p>
                    <p className="text-lg font-semibold text-foreground">{data.customer.name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Nomor Pelanggan</p>
                    <p className="text-lg font-semibold text-foreground">{data.customer.customerId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Alamat</p>
                    <p className="text-lg font-semibold text-foreground">{data.customer.address}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Kota</p>
                    <p className="text-lg font-semibold text-foreground">{data.customer.city}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Telepon</p>
                    <p className="text-lg font-semibold text-foreground">{data.customer.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <p className="text-lg font-semibold text-foreground">{data.customer.email}</p>
                  </div>
                </div>
              </Card>

              {/* Billing Details */}
              <Card className="p-8 border border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
                <h2 className="text-2xl font-bold mb-6 text-foreground">Rincian Tagihan</h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-muted-foreground">Periode</span>
                    <span className="font-semibold text-foreground">{data.billing.month}</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-muted-foreground">Meter Sebelumnya</span>
                    <span className="font-semibold text-foreground">{data.billing.previousMeter.toFixed(2)} m³</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-muted-foreground">Meter Sekarang</span>
                    <span className="font-semibold text-foreground">{data.billing.currentMeter.toFixed(2)} m³</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-muted-foreground">Pemakaian</span>
                    <span className="font-semibold text-foreground text-lg text-primary">{data.billing.usage.toFixed(2)} m³</span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-border">
                    <span className="text-muted-foreground">Tarif per m³</span>
                    <span className="font-semibold text-foreground">Rp {data.billing.tariffPerM3.toLocaleString('id-ID')}</span>
                  </div>
                </div>

                {/* Total */}
                <div className="mt-8 pt-6 border-t-2 border-primary flex justify-between items-center">
                  <span className="text-xl font-bold text-foreground">Total Bayar</span>
                  <span className="text-4xl font-bold text-primary">Rp {(data.billing.totalAmount || 0).toLocaleString('id-ID')}</span>
                </div>

                {data.billing.notes && (
                  <div className="mt-6 pt-6 border-t border-border">
                    <p className="text-sm text-muted-foreground mb-2">Catatan</p>
                    <p className="text-foreground italic">{data.billing.notes}</p>
                  </div>
                )}
              </Card>

              {/* Payment Button */}
              {data.billing.status === 'unpaid' && (
                <div className="flex gap-4">
                  <Link href={`/payment?billingId=${data.billing.id}&customerId=${data.customer.id}&amount=${data.billing.totalAmount}`} className="flex-1">
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-semibold rounded-lg">
                      Bayar Sekarang
                    </Button>
                  </Link>
                  <Button variant="outline" className="flex-1 py-6 text-lg font-semibold">
                    Unduh Invoice
                  </Button>
                </div>
              )}

              {data.billing.status === 'paid' && (
                <Link href={`/invoice?transactionId=${data.billing.id}`} className="block">
                  <Button className="w-full bg-secondary hover:bg-secondary/80 text-secondary-foreground py-6 text-lg font-semibold rounded-lg">
                    Lihat Invoice
                  </Button>
                </Link>
              )}
            </motion.div>
          )}
        </div>
      </main>
    </>
  )
}
