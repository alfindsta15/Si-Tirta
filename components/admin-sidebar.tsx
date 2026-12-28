'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { LayoutDashboard, Users, FileText, CreditCard, ImageIcon, Megaphone, LogOut, Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface AdminUser {
  email: string
  name: string
  role: string
}

export default function AdminSidebar() {
  const router = useRouter()
  const pathname = usePathname()
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const userStr = localStorage.getItem('adminUser')
    if (userStr) {
      setAdminUser(JSON.parse(userStr))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('adminToken')
    localStorage.removeItem('adminUser')
    router.push('/')
  }

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/admin/dashboard' },
    { icon: Users, label: 'Pelanggan', href: '/admin/customers' },
    { icon: FileText, label: 'Tagihan', href: '/admin/billing' },
    { icon: CreditCard, label: 'Transaksi', href: '/admin/transactions' },
    { icon: ImageIcon, label: 'Pembacaan Meter', href: '/admin/meter-readings' },
    { icon: Megaphone, label: 'Pengumuman', href: '/admin/announcements' },
  ]

  const sidebarClass = mobileOpen
    ? 'fixed inset-0 z-40 w-64'
    : 'hidden md:flex'

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-primary text-white rounded-lg"
      >
        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
        ></div>
      )}

      {/* Sidebar */}
      <aside className={`${sidebarClass} flex-col w-64 bg-card border-r border-border transition-all duration-300 ${mobileOpen ? 'fixed inset-0 z-40' : ''}`}>
        <div className="p-6 border-b border-border">
          <Link href="/admin/dashboard" className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">P</span>
            </div>
            <span className="font-bold text-lg text-foreground">PDAM Admin</span>
          </Link>
          
          {adminUser && (
            <div className="bg-secondary/50 rounded-lg p-3 text-sm">
              <p className="font-semibold text-foreground">{adminUser.name}</p>
              <p className="text-xs text-muted-foreground">{adminUser.role.replace('_', ' ')}</p>
            </div>
          )}
        </div>

        <nav className="flex-1 p-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-secondary'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="p-6 border-t border-border space-y-2">
          <Link href="/">
            <Button variant="outline" className="w-full justify-center">
              Lihat Website
            </Button>
          </Link>
          <Button
            onClick={handleLogout}
            className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground justify-center"
          >
            <LogOut className="mr-2 w-4 h-4" />
            Keluar
          </Button>
        </div>
      </aside>
    </>
  )
}
