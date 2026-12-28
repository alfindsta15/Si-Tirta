'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/navbar'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { ChevronDown, Search } from 'lucide-react'
import { createClient } from '@supabase/supabase-js'
import { motion, AnimatePresence } from 'framer-motion'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

interface FAQ {
  id: string
  question: string
  answer: string
  category: string
}

const CATEGORIES = [
  'Semua',
  'Billing',
  'Payment',
  'Tariff',
  'Support',
  'Maintenance',
  'Security'
]

export default function FAQPage() {
  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [filteredFaqs, setFilteredFaqs] = useState<FAQ[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        const { data, error } = await supabase
          .from('faq')
          .select('*')
          .eq('is_published', true)
          .order('display_order', { ascending: true })

        if (error) throw error
        setFaqs(data || [])
      } catch (error) {
        console.error('Error fetching FAQs:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFAQs()
  }, [])

  useEffect(() => {
    let filtered = faqs

    // Filter by category
    if (selectedCategory !== 'Semua') {
      filtered = filtered.filter(faq =>
        faq.category.toLowerCase() === selectedCategory.toLowerCase()
      )
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(faq =>
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredFaqs(filtered)
  }, [faqs, selectedCategory, searchTerm])

  return (
    <>
      <Navbar />
      <main className="pt-16 min-h-screen bg-gradient-to-b from-white to-secondary dark:from-slate-950 dark:to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Page Header */}
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-4xl font-bold text-foreground">Pertanyaan Umum (FAQ)</h1>
            <p className="text-lg text-muted-foreground">Temukan jawaban atas pertanyaan Anda tentang PDAM Digital</p>
          </div>

          {/* Search Bar */}
          <div className="relative mb-12">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Cari pertanyaan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 py-6 text-lg rounded-lg border-primary/30"
            />
          </div>

          {/* Category Filter */}
          <div className="mb-8 flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground hover:border-primary border border-border'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FAQs List */}
          <div className="space-y-3">
            {loading ? (
              <div className="text-center py-12">
                <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto"></div>
              </div>
            ) : filteredFaqs.length === 0 ? (
              <Card className="p-8 text-center">
                <p className="text-lg text-muted-foreground">Tidak ada FAQ yang ditemukan</p>
              </Card>
            ) : (
              filteredFaqs.map((faq, index) => (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    className="cursor-pointer overflow-hidden border border-border hover:border-primary/50 transition-all duration-200"
                    onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
                  >
                    <div className="p-6 flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                            {faq.category}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-foreground">{faq.question}</h3>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 text-primary transition-transform duration-300 flex-shrink-0 ml-4 ${
                          expandedId === faq.id ? 'rotate-180' : ''
                        }`}
                      />
                    </div>

                    <AnimatePresence>
                      {expandedId === faq.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="border-t border-border"
                        >
                          <div className="p-6 bg-secondary/5">
                            <p className="text-foreground leading-relaxed">{faq.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>
                </motion.div>
              ))
            )}
          </div>

          {/* Contact CTA */}
          <div className="mt-12 p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl border border-primary/20 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">Pertanyaan Tidak Terjawab?</h2>
            <p className="text-muted-foreground mb-6">
              Tim customer service kami siap membantu Anda 24/7
            </p>
            <div className="space-y-2 text-sm">
              <p className="font-semibold text-foreground">
                📞 Hubungi kami di: <span className="text-primary">121</span>
              </p>
              <p className="font-semibold text-foreground">
                📧 Email: <span className="text-primary">support@pdam.id</span>
              </p>
              <p className="font-semibold text-foreground">
                💬 Chat dengan Si Tirta: <span className="text-primary">Tanya Sekarang</span>
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
