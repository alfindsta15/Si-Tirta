'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export default function AdminBilling() {
  return (
    <div className="p-6 md:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Manajemen Tagihan</h1>
          <p className="text-muted-foreground mt-1">Kelola semua data tagihan air pelanggan</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="mr-2 w-4 h-4" />
          Tambah Tagihan
        </Button>
      </div>

      <Card className="p-12 text-center border border-border">
        <h2 className="text-2xl font-bold text-foreground mb-4">Billing Management</h2>
        <p className="text-muted-foreground mb-8">
          Fitur manajemen tagihan akan dikembangkan dengan:
        </p>
        <ul className="space-y-2 text-sm text-muted-foreground text-left max-w-lg mx-auto">
          <li>✓ Lihat daftar semua tagihan dengan filter</li>
          <li>✓ Tambah tagihan baru untuk pelanggan</li>
          <li>✓ Edit data tagihan yang ada</li>
          <li>✓ Hapus tagihan (dengan konfirmasi)</li>
          <li>✓ Status tagihan (lunas/belum lunas)</li>
          <li>✓ Ekspor data tagihan ke Excel</li>
        </ul>
      </Card>
    </div>
  )
}
