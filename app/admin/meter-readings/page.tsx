'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, XCircle, Clock } from 'lucide-react'

export default function AdminMeterReadings() {
  return (
    <div className="p-6 md:p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Verifikasi Pembacaan Meter</h1>
        <p className="text-muted-foreground mt-1">Verifikasi foto dan data pembacaan meter dari pelanggan</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="p-6 bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-800">
          <Clock className="w-8 h-8 text-yellow-600 mb-2" />
          <p className="text-sm text-muted-foreground mb-1">Menunggu Verifikasi</p>
          <p className="text-3xl font-bold text-foreground">0</p>
        </Card>
        <Card className="p-6 bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800">
          <CheckCircle className="w-8 h-8 text-green-600 mb-2" />
          <p className="text-sm text-muted-foreground mb-1">Terverifikasi</p>
          <p className="text-3xl font-bold text-foreground">0</p>
        </Card>
        <Card className="p-6 bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800">
          <XCircle className="w-8 h-8 text-red-600 mb-2" />
          <p className="text-sm text-muted-foreground mb-1">Ditolak</p>
          <p className="text-3xl font-bold text-foreground">0</p>
        </Card>
      </div>

      <Card className="p-12 text-center border border-border">
        <h2 className="text-2xl font-bold text-foreground mb-4">Meter Reading Verification</h2>
        <p className="text-muted-foreground mb-8">
          Fitur verifikasi pembacaan meter akan mencakup:
        </p>
        <ul className="space-y-2 text-sm text-muted-foreground text-left max-w-lg mx-auto">
          <li>✓ Lihat foto pembacaan meter dari pelanggan</li>
          <li>✓ Verifikasi keaslian dan kejelasan foto</li>
          <li>✓ Bandingkan dengan data meter sebelumnya</li>
          <li>✓ Approve atau reject pembacaan</li>
          <li>✓ Tambahkan catatan verifikasi</li>
          <li>✓ Update status di database</li>
        </ul>
      </Card>
    </div>
  )
}
