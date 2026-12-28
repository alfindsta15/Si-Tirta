'use client'

import { Card } from '@/components/ui/card'

export default function AdminTransactions() {
  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Manajemen Transaksi</h1>
        <p className="text-muted-foreground mt-1">Lihat dan kelola semua transaksi pembayaran</p>
      </div>

      <Card className="p-12 text-center border border-border">
        <h2 className="text-2xl font-bold text-foreground mb-4">Transactions Management</h2>
        <p className="text-muted-foreground mb-8">
          Fitur ini akan menampilkan:
        </p>
        <ul className="space-y-2 text-sm text-muted-foreground text-left max-w-lg mx-auto">
          <li>✓ Daftar semua transaksi dengan filter status</li>
          <li>✓ Nomor invoice dan invoice number</li>
          <li>✓ Metode pembayaran (QRIS/Transfer)</li>
          <li>✓ Tanggal transaksi dan nominal</li>
          <li>✓ Status verifikasi transaksi</li>
          <li>✓ Detail pelanggan dan tagihan terkait</li>
        </ul>
      </Card>
    </div>
  )
}
