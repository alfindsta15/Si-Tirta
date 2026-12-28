'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Send, Loader2, Bot, User } from 'lucide-react'
import { motion } from 'framer-motion'

interface Message {
  id: string
  text: string
  sender: 'user' | 'bot'
  timestamp: Date
}

const INITIAL_SUGGESTIONS = [
  'Berapa tarif air per m³?',
  'Bagaimana cara cek tagihan?',
  'Metode pembayaran apa saja?',
  'Bagaimana cara bayar tagihan?',
]

const FAQ_URL = '/data/faq.json'

export default function ChatbotWidget() {

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Halo! 👋 Saya Si Tirta, asisten virtual PDAM Digital. Ada yang bisa saya bantu?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ])

  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [faqData, setFaqData] = useState<{ question: string; answer: string }[]>([])

  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetch(FAQ_URL)
      .then((res) => res.json())
      .then(setFaqData)
      .catch(() => {})
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const getFaqAnswer = (msg: string) => {
    const lower = msg.toLowerCase()
    const item = faqData.find((f) =>
      lower.includes(f.question.toLowerCase())
    )
    return item ? item.answer : null
  }

  const handleSendMessage = async (text: string = input) => {
    if (!text.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {

      const faqAnswer = getFaqAnswer(text)

      if (faqAnswer) {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            text: faqAnswer,
            sender: 'bot',
            timestamp: new Date(),
          },
        ])
        return
      }

      const response = await fetch('/api/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text.trim() }),
      })

      const data = await response.json()

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.reply || 'Maaf, saya tidak dapat menjawab pertanyaan tersebut.',
        sender: 'bot',
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])

    } catch (error) {

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          text: 'Terjadi kesalahan. Silakan coba lagi atau hubungi customer service 121.',
          sender: 'bot',
          timestamp: new Date(),
        },
      ])

    } finally {
      setIsLoading(false)
    }
  }

  return (

    <div className="w-full h-[620px]">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="h-full flex flex-col rounded-3xl
        border border-slate-200 dark:border-slate-700
        bg-white/90 dark:bg-slate-900/90
        backdrop-blur-xl
        shadow-[0_20px_60px_rgba(0,0,0,0.15)]
        overflow-hidden"
      >

        {/* HEADER */}

        <div className="flex items-center gap-3 p-4
bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600
text-black dark:text-white">

  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
    <img src="/SiTirta.png" className="w-6 h-6"/>
  </div>

  <div>
    <h3 className="font-semibold tracking-wide">
      Si Tirta AI
    </h3>

    <p className="text-xs opacity-90">
      Asisten PDAM Digital
    </p>
  </div>

</div>

        {/* CHAT AREA */}

        <div className="flex-1 overflow-y-auto p-6 space-y-4">

          {messages.map((message) => (

            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${
                message.sender === 'user'
                  ? 'justify-end'
                  : 'justify-start'
              }`}
            >

              <div className="flex items-end gap-2 max-w-[80%]">

                {message.sender === 'bot' && (
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-500 text-white">
                    <Bot size={16}/>
                  </div>
                )}

                <div
                  className={`px-4 py-2 rounded-2xl text-sm
                  ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white'
                      : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'
                  }`}
                >

                  <p className="whitespace-pre-line">{message.text}</p>

                  <p className="text-[10px] opacity-50 mt-1">
                    {message.timestamp.toLocaleTimeString('id-ID',{
                      hour:'2-digit',
                      minute:'2-digit'
                    })}
                  </p>

                </div>

                {message.sender === 'user' && (
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-300 dark:bg-slate-700">
                    <User size={16}/>
                  </div>
                )}

              </div>

            </motion.div>

          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin"/>
              Si Tirta sedang mengetik...
            </div>
          )}

          {messages.length === 1 && !isLoading && (

            <div className="space-y-2">

              <p className="text-xs text-muted-foreground font-semibold">
                Pertanyaan populer
              </p>

              <div className="flex flex-wrap gap-2">

                {INITIAL_SUGGESTIONS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(s)}
                    className="text-xs px-3 py-1 rounded-full
                    border border-slate-200 dark:border-slate-700
                    bg-white dark:bg-slate-800
                    hover:border-blue-500 transition"
                  >
                    {s}
                  </button>
                ))}

              </div>

            </div>

          )}

          <div ref={messagesEndRef}/>

        </div>

        {/* INPUT */}

        <div className="border-t border-slate-200 dark:border-slate-700
        p-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur">

          <div className="flex gap-2">

            <Input
              placeholder="Tanyakan sesuatu..."
              value={input}
              onChange={(e)=>setInput(e.target.value)}
              onKeyDown={(e)=>{
                if(e.key==='Enter'){
                  handleSendMessage()
                }
              }}
              className="rounded-full"
            />

            <Button
              onClick={()=>handleSendMessage()}
              disabled={!input.trim() || isLoading}
              className="rounded-full bg-gradient-to-r from-blue-500 to-indigo-500"
            >
              <Send size={16}/>
            </Button>

          </div>

        </div>

      </motion.div>

    </div>

  )
}