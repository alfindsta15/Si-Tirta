'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Navbar from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Download, Home, FileText } from 'lucide-react'
import Link from 'next/link'

export default function Invoice() {
  const searchParams = useSearchParams()
  const transactionId = searchParams?.get('transactionId')

  const [invoiceData, setInvoiceData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!transactionId) return

    const fetchInvoice = async () => {
      try {
        const res = await fetch(`/api/invoice/detail?transactionId=${transactionId}`)
        const data = await res.json()
        setInvoiceData(data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchInvoice()
  }, [transactionId])

  const handleDownloadPDF = async () => {
    try {
      const response = await fetch(`/api/invoice/generate?transactionId=${transactionId}`)

      if (!response.ok) throw new Error('Failed to download invoice')

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')

      link.href = url
      link.download = `Invoice-${transactionId}.pdf`

      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      window.URL.revokeObjectURL(url)
    } catch (error) {
      alert('Gagal mengunduh invoice.')
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="pt-24 text-center">Memuat invoice...</div>
      </>
    )
  }

  if (!invoiceData) {
    return (
      <>
        <Navbar />
        <div className="pt-24 text-center text-red-500">
          Invoice tidak ditemukan
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gradient-to-b from-white to-secondary dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-4xl mx-auto px-4 py-12">

          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold">Invoice</h1>
            <p className="text-muted-foreground">Bukti pembayaran resmi Anda</p>
          </div>

          <Card className="p-12 shadow-xl">
            <div className="space-y-8">

              {/* HEADER */}
              <div className="flex justify-between border-b pb-8">
                <div>
                  <h2 className="text-3xl font-bold text-primary">PDAM DIGITAL</h2>
                  <p className="text-sm text-muted-foreground">
                    Perusahaan Daerah Air Minum
                  </p>
                </div>

                <div className="text-right">
                  <h3 className="text-2xl font-bold">INVOICE</h3>
                  <p className="text-sm">
                    Nomor: {invoiceData.invoice_number || "-"}
                  </p>
                  <p className="text-sm">
                    Tanggal: {invoiceData.payment_date
                    ? new Date(invoiceData.payment_date).toLocaleDateString('id-ID')
                       : "-"}
                  </p>
                  <p className="text-green-600 font-semibold mt-2">
                    Status: {invoiceData.status?.toUpperCase() || "PENDING"}
                  </p>
                </div>
              </div>

              {/* DETAIL */}
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold mb-2">Metode Pembayaran:</h4>
                  <p className="text-muted-foreground">
                   {invoiceData.payment_method?.toUpperCase() || "QRIS"}
                  </p>
                </div>
              </div>

              {/* ITEM */}
              <div className="border-t border-b py-6">
                <div className="grid grid-cols-3 font-bold mb-4">
                  <span>Deskripsi</span>
                  <span className="text-right">Jumlah</span>
                  <span className="text-right">Total</span>
                </div>

                <div className="grid grid-cols-3">
                  <span>Tagihan Air Bulanan</span>
                  <span className="text-right">1</span>
                 <span className="text-right font-semibold">
  Rp {invoiceData.amount?.toLocaleString('id-ID') || "0"}
</span>
                </div>
              </div>

              {/* TOTAL */}
              <div className="flex justify-end">
                <div className="w-1/3 space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>
  Rp {invoiceData.amount?.toLocaleString('id-ID') || "0"}
</span>
                  </div>

                  <div className="flex justify-between border-t pt-2 font-bold text-primary text-lg">
                    <span>Total Bayar:</span>
                   <span>
  Rp {invoiceData.amount?.toLocaleString('id-ID') || "0"}
</span>
                  </div>
                </div>
              </div>

              {/* FOOTER */}
              <div className="border-t pt-8 text-center text-xs text-muted-foreground">
                Dokumen ini adalah bukti pembayaran resmi dari PDAM.
              </div>

            </div>
          </Card>

          {/* BUTTON */}
          <div className="flex gap-4 mt-8">
            <Button
              onClick={handleDownloadPDF}
              className="flex-1"
            >
              <Download className="mr-2 h-5 w-5" />
              Unduh PDF
            </Button>

            <Link href="/">
              <Button variant="outline">
                <Home className="mr-2 h-5 w-5" />
                Beranda
              </Button>
            </Link>
          </div>

        </div>
      </main>
    </>
  )
}