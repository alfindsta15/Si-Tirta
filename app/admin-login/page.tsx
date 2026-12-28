'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { AlertCircle, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'
import bcrypt from 'bcryptjs'

// Dummy admin users for demo (in production, use database)
const ADMIN_USERS = [
  {
    email: 'admin@pdam.id',
    password: 'password123', // In production, use hashed password
    name: 'Administrator Utama',
    role: 'super_admin'
  },
  {
    email: 'billing@pdam.id',
    password: 'password123',
    name: 'Petugas Billing',
    role: 'billing_officer'
  },
  {
    email: 'meter@pdam.id',
    password: 'password123',
    name: 'Petugas Meter',
    role: 'meter_reader'
  }
]

export default function AdminLogin() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // Find user
      const user = ADMIN_USERS.find(u => u.email === email)
      
      if (!user) {
        throw new Error('Email atau password salah')
      }

      // Verify password (in production, use bcrypt verification)
      if (user.password !== password) {
        throw new Error('Email atau password salah')
      }

      // Store auth token in localStorage
      const token = btoa(JSON.stringify({
        email: user.email,
        role: user.role,
        name: user.name,
        timestamp: new Date().getTime()
      }))

      localStorage.setItem('adminToken', token)
      localStorage.setItem('adminUser', JSON.stringify({
        email: user.email,
        name: user.name,
        role: user.role
      }))

      // Redirect to admin dashboard
      router.push('/admin/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login gagal')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center px-4 py-12">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
      </div>

      {/* Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        <Card className="p-8 shadow-2xl bg-white dark:bg-slate-950">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-lg mb-4">
              <span className="text-2xl font-bold text-white">P</span>
            </div>
            <h1 className="text-3xl font-bold text-foreground">PDAM Digital</h1>
            <p className="text-sm text-muted-foreground mt-2">Admin Panel Login</p>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 bg-destructive/10 border border-destructive/30 rounded-lg p-4 flex items-start gap-3"
            >
              <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-sm text-destructive">{error}</p>
            </motion.div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-semibold text-foreground">
                Email
              </label>
              <Input
                id="email"
                type="email"
                placeholder="admin@pdam.id"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                className="text-lg"
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm font-semibold text-foreground">
                Password
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                  className="text-lg pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading || !email || !password}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-semibold rounded-lg"
            >
              {loading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
              {loading ? 'Logging in...' : 'Login'}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 pt-8 border-t border-border">
            <p className="text-xs font-semibold text-muted-foreground mb-3">DEMO CREDENTIALS:</p>
            <div className="space-y-2 text-xs text-muted-foreground">
              <p>📧 <span className="text-foreground">admin@pdam.id</span></p>
              <p>🔑 <span className="text-foreground">password123</span></p>
            </div>
            <p className="text-xs text-muted-foreground mt-4">
              (Dalam production, gunakan authentication system yang aman)
            </p>
          </div>

          {/* Back Link */}
          <div className="mt-6 text-center">
            <a href="/" className="text-sm text-primary hover:underline">
              ← Kembali ke Beranda
            </a>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}
