'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export default function AdminAnnouncements() {
  return (
    <div className="p-6 md:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Kelola Pengumuman</h1>
          <p className="text-muted-foreground mt-1">Buat dan kelola pengumuman untuk pelanggan</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          <Plus className="mr-2 w-4 h-4" />
          Pengumuman Baru
        </Button>
      </div>

      <Card className="p-12 text-center border border-border">
        <h2 className="text-2xl font-bold text-foreground mb-4">Announcements Management</h2>
        <p className="text-muted-foreground mb-8">
          Fitur manajemen pengumuman mencakup:
        </p>
        <ul className="space-y-2 text-sm text-muted-foreground text-left max-w-lg mx-auto">
          <li>✓ Buat pengumuman baru dengan title dan content</li>
          <li>✓ Kategori pengumuman (maintenance, layanan, info)</li>
          <li>✓ Publish/unpublish pengumuman</li>
          <li>✓ Edit pengumuman yang sudah dibuat</li>
          <li>✓ Hapus pengumuman (soft delete)</li>
          <li>✓ Lihat tanggal dibuat dan diupdate</li>
        </ul>
      </Card>
    </div>
  )
}
