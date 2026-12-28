'use client'

import { useState, useRef } from 'react'
import Navbar from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Camera, Upload, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function MeterReading() {
  const [customerId, setCustomerId] = useState('')
  const [meterValue, setMeterValue] = useState('')
  const [photo, setPhoto] = useState<File | null>(null)
  const [preview, setPreview] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Ukuran file tidak boleh lebih dari 5MB')
        return
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('File harus berupa gambar')
        return
      }

      setPhoto(file)
      setError('')

      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    if (!customerId || !meterValue || !photo) {
      setError('Semua field harus diisi')
      return
    }

    setLoading(true)

    try {
      const formData = new FormData()
      formData.append('customerId', customerId.toUpperCase())
      formData.append('meterValue', meterValue)
      formData.append('photo', photo)

      const response = await fetch('/api/meter/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Gagal mengunggah pembacaan meter')
      }

      const data = await response.json()
      setSuccess(true)
      setCustomerId('')
      setMeterValue('')
      setPhoto(null)
      setPreview('')

      // Reset form after success
      setTimeout(() => {
        setSuccess(false)
      }, 5000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat mengunggah')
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
            <h1 className="text-4xl font-bold text-foreground">Catat Pembacaan Meteran</h1>
            <p className="text-lg text-muted-foreground">
              Unggah foto meteran air Anda sebagai bukti pembacaan untuk verifikasi admin
            </p>
          </div>

          {/* Success Message */}
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg p-4 flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-green-700 dark:text-green-400">Berhasil!</h3>
                <p className="text-sm text-green-600 dark:text-green-500">
                  Pembacaan meter Anda telah berhasil diunggah. Tim kami akan segera memverifikasinya.
                </p>
              </div>
            </motion.div>
          )}

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 bg-destructive/10 border border-destructive/30 rounded-lg p-4 flex items-start gap-3"
            >
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-destructive">Kesalahan</h3>
                <p className="text-sm text-destructive/80">{error}</p>
              </div>
            </motion.div>
          )}

          <div className="grid md:grid-cols-2 gap-8">
            {/* Form Section */}
            <Card className="p-8 border border-border shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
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
                  <label htmlFor="meterValue" className="block text-sm font-semibold text-foreground">
                    Nilai Meteran (m³)
                  </label>
                  <Input
                    id="meterValue"
                    type="number"
                    placeholder="Contoh: 1045"
                    value={meterValue}
                    onChange={(e) => setMeterValue(e.target.value)}
                    disabled={loading}
                    step="0.01"
                    className="text-lg"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-foreground mb-3">Foto Meteran</label>
                  
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />

                  <input
                    ref={cameraInputRef}
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />

                  <div className="space-y-3">
                    <Button
                      type="button"
                      onClick={() => cameraInputRef.current?.click()}
                      disabled={loading}
                      variant="outline"
                      className="w-full py-6 text-base font-semibold rounded-lg border-primary/30"
                    >
                      <Camera className="mr-2 h-5 w-5" />
                      Ambil Foto
                    </Button>

                    <Button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={loading}
                      variant="outline"
                      className="w-full py-6 text-base font-semibold rounded-lg border-primary/30"
                    >
                      <Upload className="mr-2 h-5 w-5" />
                      Pilih dari Galeri
                    </Button>
                  </div>
                </div>

                {photo && (
                  <div className="p-4 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg">
                    <p className="text-sm font-semibold text-green-700 dark:text-green-400">
                      ✓ File dipilih: {photo.name}
                    </p>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={loading || !customerId || !meterValue || !photo}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-semibold rounded-lg"
                >
                  {loading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
                  {loading ? 'Mengunggah...' : 'Unggah Pembacaan'}
                </Button>
              </form>

              {/* Info Box */}
              <div className="mt-8 pt-8 border-t border-border">
                <h3 className="font-semibold text-foreground mb-3">Tips Unggah Foto</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>✓ Pastikan meteran terlihat jelas dan fokus</li>
                  <li>✓ Cahaya cukup agar angka mudah dibaca</li>
                  <li>✓ Ukuran file maksimal 5MB</li>
                  <li>✓ Format: JPG, PNG, atau JPEG</li>
                  <li>✓ Admin akan verifikasi dalam 24 jam</li>
                </ul>
              </div>
            </Card>

            {/* Preview Section */}
            <div className="space-y-6">
              {preview && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <Card className="overflow-hidden border border-border shadow-lg">
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-full h-auto object-cover"
                    />
                    <div className="p-4 bg-secondary/50">
                      <p className="text-sm text-muted-foreground text-center">
                        Preview Foto Meteran Anda
                      </p>
                    </div>
                  </Card>
                </motion.div>
              )}

              {!preview && (
                <Card className="p-12 border-2 border-dashed border-primary/30 text-center">
                  <Camera className="w-16 h-16 text-primary/30 mx-auto mb-4" />
                  <p className="text-lg font-semibold text-foreground mb-2">
                    Preview Foto
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Foto yang Anda ambil akan ditampilkan di sini
                  </p>
                </Card>
              )}

              {/* Status Info */}
              <Card className="p-6 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-3">Status Verifikasi</h3>
                <div className="space-y-2 text-sm text-blue-800 dark:text-blue-400">
                  <p>📋 Menunggu Verifikasi → Admin menerima pembacaan Anda</p>
                  <p>⏳ Dalam Proses → Admin sedang memverifikasi</p>
                  <p>✓ Terverifikasi → Pembacaan diterima dan dicatat</p>
                  <p>✕ Ditolak → Foto tidak jelas, harap upload ulang</p>
                </div>
              </Card>

              {/* Example Card */}
              <Card className="p-6 border border-border">
                <h3 className="font-semibold text-foreground mb-3">Contoh Foto yang Baik</h3>
                <div className="bg-secondary/50 rounded-lg p-4 text-center">
                  <p className="text-sm text-muted-foreground">
                    🎯 Meteran terlihat jelas dengan angka yang terbaca
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
