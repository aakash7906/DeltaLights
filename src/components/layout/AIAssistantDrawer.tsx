import * as React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Bot,
  Plus,
  Send,
  User,
  X,
} from 'lucide-react'
import {
  generateAssistantReply,
  QUICK_PROMPTS,
  type AssistantAction,
} from '@/lib/aiEngine'
import type { Product } from '@/types'
import { useCart } from '@/context/CartContext'
import { useOperations } from '@/context/OperationsContext'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn, formatCurrency } from '@/lib/utils'

interface ChatMessage {
  id: string
  role: 'assistant' | 'user'
  text: string
  tag?: string
  products?: Product[]
  actions?: AssistantAction[]
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  tag: 'Delta AI',
  text: "Hi! I'm the Delta Lights AI Assistant. Ask me about vehicle fitment, Horizon LED light bars, dealer locations, or paste a fleet requirement for an instant quote estimate.",
  actions: [{ label: 'Open AI Ops Hub', to: '/operations' }],
}

export function AIAssistantDrawer() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { addItem } = useCart()
  const {
    isAssistantOpen,
    pendingPrompt,
    openAssistant,
    closeAssistant,
    clearPendingPrompt,
  } = useOperations()

  const [messages, setMessages] = React.useState<ChatMessage[]>([WELCOME_MESSAGE])
  const [input, setInput] = React.useState('')
  const [isTyping, setIsTyping] = React.useState(false)
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const scrollToBottom = React.useCallback(() => {
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight
      }
    })
  }, [])

  const sendPrompt = React.useCallback(
    (text: string) => {
      const cleaned = text.trim()
      if (!cleaned) return

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: cleaned,
      }
      setMessages((prev) => [...prev, userMsg])
      setInput('')
      setIsTyping(true)
      scrollToBottom()

      window.setTimeout(() => {
        const reply = generateAssistantReply(cleaned)
        const assistantMsg: ChatMessage = {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: reply.text,
          tag: reply.tag,
          products: reply.products,
          actions: reply.actions,
        }
        setMessages((prev) => [...prev, assistantMsg])
        setIsTyping(false)
        scrollToBottom()
      }, 420)
    },
    [scrollToBottom],
  )

  React.useEffect(() => {
    if (!isAssistantOpen || !pendingPrompt) return
    const prompt = pendingPrompt
    clearPendingPrompt()
    const timer = window.setTimeout(() => sendPrompt(prompt), 0)
    return () => window.clearTimeout(timer)
  }, [isAssistantOpen, pendingPrompt, clearPendingPrompt, sendPrompt])

  React.useEffect(() => {
    if (isAssistantOpen) {
      scrollToBottom()
      window.setTimeout(() => inputRef.current?.focus(), 120)
    }
  }, [isAssistantOpen, scrollToBottom])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendPrompt(input)
  }

  const handleAction = (action: AssistantAction) => {
    if (action.to) {
      closeAssistant()
      navigate(action.to)
    } else if (action.prompt) {
      sendPrompt(action.prompt)
    }
  }

  const hideTrigger = pathname === '/operations'

  return (
    <>
      {/* Floating AI Trigger Button */}
      {!isAssistantOpen && !hideTrigger && (
        <button
          type="button"
          onClick={() => openAssistant()}
          aria-label="Open Delta AI Assistant"
          className="fixed right-4 bottom-24 z-30 flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-primary px-3.5 text-[11px] font-semibold text-primary-foreground shadow-lg transition-all hover:bg-primary/90 active:scale-[0.97] md:right-6 md:bottom-6"
        >

          <span>Delta AI</span>
        </button>
      )}

      {/* Slide-over Assistant Drawer */}
      {isAssistantOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="absolute inset-0 bg-inverted/40 backdrop-blur-xs"
            onClick={closeAssistant}
          />
          <aside
            aria-label="Delta Lights AI Assistant"
            className="relative flex h-full w-full max-w-md flex-col bg-background shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">

                </div>
                <div>
                  <h2 className="text-sm font-semibold leading-tight">
                    Delta AI Assistant
                  </h2>
                  <p className="text-[11px] text-muted-foreground">
                    Fitment, SKUs & fleet quote helper
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    closeAssistant()
                    navigate('/operations')
                  }}
                  className="cursor-pointer rounded-full border border-border px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  AI Ops
                </button>
                <button
                  type="button"
                  onClick={closeAssistant}
                  aria-label="Close AI assistant"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full hover:bg-secondary"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    'flex gap-2.5',
                    msg.role === 'user' ? 'justify-end' : 'justify-start',
                  )}
                >
                  {msg.role === 'assistant' && (
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
                      <Bot className="h-3.5 w-3.5" />
                    </div>
                  )}

                  <div
                    className={cn(
                      'max-w-[85%] space-y-2.5',
                      msg.role === 'user' ? 'items-end' : 'items-start',
                    )}
                  >
                    <div
                      className={cn(
                        'rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px]',
                        msg.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'border border-border bg-card text-foreground',
                      )}
                    >
                      {msg.tag && msg.role === 'assistant' && (
                        <Badge
                          variant="secondary"
                          className="mb-1.5 text-[10px]"
                        >
                          {msg.tag}
                        </Badge>
                      )}
                      <p className="whitespace-pre-line">{msg.text}</p>
                    </div>

                    {/* Matched Product Cards */}
                    {msg.products && msg.products.length > 0 && (
                      <div className="space-y-2">
                        {msg.products.map((product) => (
                          <div
                            key={product.id}
                            className="flex items-center gap-3 rounded-xl border border-border bg-card p-2.5"
                          >
                            <div className="h-12 w-14 shrink-0 overflow-hidden rounded-lg bg-surface-subtle p-1">
                              <img
                                src={product.image}
                                alt={product.shortName}
                                className="h-full w-full object-contain"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <button
                                type="button"
                                onClick={() => {
                                  closeAssistant()
                                  navigate(`/product/${product.slug}`)
                                }}
                                className="block max-w-full cursor-pointer truncate text-left text-xs font-semibold text-foreground hover:underline"
                              >
                                {product.shortName}
                              </button>
                              <p className="text-[10px] text-muted-foreground">
                                #{product.partNumber} · {formatCurrency(product.price)}
                              </p>
                            </div>
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 rounded-full px-2.5 text-[11px]"
                              onClick={() => addItem(product)}
                            >
                              <Plus className="h-3 w-3" />
                              Bag
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Quick Action Buttons */}
                    {msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {msg.actions.map((action) => (
                          <button
                            key={action.label}
                            type="button"
                            onClick={() => handleAction(action)}
                            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-border bg-surface-subtle px-3 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-secondary"
                          >
                            {action.label}
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {msg.role === 'user' && (
                    <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
                      <User className="h-3.5 w-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
                    <Bot className="h-3.5 w-3.5" />
                  </div>
                  <div className="rounded-2xl border border-border bg-card px-4 py-2.5 text-xs text-muted-foreground">
                    Analyzing catalog & fitment…
                  </div>
                </div>
              )}
            </div>

            {/* Starter Prompt Chips */}
            <div className="border-t border-border bg-surface-subtle px-4 pt-3 pb-2">
              <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendPrompt(prompt)}
                    className="shrink-0 cursor-pointer rounded-full border border-border bg-background px-3 py-1 text-[11px] font-medium text-foreground transition-colors hover:bg-secondary"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-border bg-background px-4 py-3"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask fitment, part #, or fleet quote…"
                className="h-10 flex-1 rounded-full border border-input bg-background px-4 text-xs text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
              />
              <Button
                type="submit"
                size="icon"
                className="h-10 w-10 rounded-full"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
              >
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </aside>
        </div>
      )}
    </>
  )
}
