'use client'

import { useState, useEffect } from 'react'
import { Card } from '@/components/ui/card'
import { Users, FileText, CreditCard, TrendingUp } from 'lucide-react'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalBilling: 0,
    totalTransactions: 0,
    totalRevenue: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch customers count
        const { count: customersCount } = await supabase
          .from('customers')
          .select('*', { count: 'exact', head: true })

        // Fetch billing count
        const { count: billingCount } = await supabase
          .from('billing')
          .select('*', { count: 'exact', head: true })

        // Fetch transactions
        const { data: transactions } = await supabase
          .from('transactions')
          .select('amount, status')
          .eq('status', 'success')

        const totalRevenue = transactions?.reduce((sum, tx) => sum + (tx.amount || 0), 0) || 0

        setStats({
          totalCustomers: customersCount || 0,
          totalBilling: billingCount || 0,
          totalTransactions: transactions?.length || 0,
          totalRevenue,
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const statCards = [
    {
      icon: Users,
      label: 'Total Pelanggan',
      value: stats.totalCustomers,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-950/30'
    },
    {
      icon: FileText,
      label: 'Total Tagihan',
      value: stats.totalBilling,
      color: 'text-green-600',
      bgColor: 'bg-green-50 dark:bg-green-950/30'
    },
    {
      icon: CreditCard,
      label: 'Total Transaksi',
      value: stats.totalTransactions,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50 dark:bg-purple-950/30'
    },
    {
      icon: TrendingUp,
      label: 'Total Pendapatan',
      value: `Rp ${stats.totalRevenue.toLocaleString('id-ID')}`,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-950/30'
    }
  ]

  return (
    <div className="p-6 md:p-8 space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-bold text-foreground">Dashboard Admin</h1>
        <p className="text-muted-foreground mt-2">Ringkasan data dan statistik sistem PDAM Digital</p>
      </div>

      {/* Stats Cards */}
      {loading ? (
        <div className="grid md:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="p-6 bg-gradient-to-br from-muted to-muted/50 animate-pulse">
              <div className="h-4 bg-border rounded w-3/4 mb-4"></div>
              <div className="h-8 bg-border rounded w-1/2"></div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-4 gap-6">
          {statCards.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <Card key={idx} className={`p-6 ${stat.bgColor} border-0`}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              </Card>
            )
          })}
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 border border-border">
          <h2 className="text-xl font-bold text-foreground mb-4">Tindakan Cepat</h2>
          <div className="space-y-2">
            <a href="/admin/customers" className="block p-3 bg-secondary hover:bg-secondary/80 rounded-lg transition-colors text-foreground font-medium">
              → Kelola Pelanggan
            </a>
            <a href="/admin/billing" className="block p-3 bg-secondary hover:bg-secondary/80 rounded-lg transition-colors text-foreground font-medium">
              → Kelola Tagihan
            </a>
            <a href="/admin/meter-readings" className="block p-3 bg-secondary hover:bg-secondary/80 rounded-lg transition-colors text-foreground font-medium">
              → Verifikasi Meteran
            </a>
          </div>
        </Card>

        <Card className="p-6 border border-border">
          <h2 className="text-xl font-bold text-foreground mb-4">Informasi Sistem</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className="font-semibold text-green-600">✓ Aktif</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Database:</span>
              <span className="font-semibold">Supabase Connected</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Last Update:</span>
              <span className="font-semibold">{new Date().toLocaleDateString('id-ID')}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6 border border-border">
        <h2 className="text-xl font-bold text-foreground mb-4">Panduan Admin</h2>
        <div className="space-y-3 text-sm text-muted-foreground">
          <p>📋 Kelola semua aspek operasional PDAM Digital dari dashboard ini</p>
          <p>👥 Tambah, edit, atau hapus data pelanggan dengan mudah</p>
          <p>💰 Monitor pembayaran dan transaksi secara real-time</p>
          <p>📸 Verifikasi pembacaan meter dari foto yang diunggah pelanggan</p>
          <p>📢 Buat dan kelola pengumuman untuk pelanggan</p>
        </div>
      </Card>
    </div>
  )
}
