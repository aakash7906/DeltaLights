import * as React from 'react'
import { analyzeTicketInput, type TicketAnalysis } from '@/lib/aiEngine'
import { PRODUCTS } from '@/data/catalog'

export type TicketStatus = 'New' | 'Reviewed' | 'Replied'

export interface OpsTicket extends TicketAnalysis {
  id: string
  source: 'Consultation' | 'Contact'
  name: string
  email: string
  vehicle?: string
  subject: string
  message: string
  submittedAt: string
  status: TicketStatus
  isLiveSubmission?: boolean
}

interface NewTicketInput {
  id?: string
  source: 'Consultation' | 'Contact'
  name: string
  email: string
  serviceType?: string
  vehicle?: string
  subject?: string
  message?: string
}

interface OperationsContextValue {
  tickets: OpsTicket[]
  newCount: number
  isAssistantOpen: boolean
  pendingPrompt: string | null
  openAssistant: (prompt?: string) => void
  closeAssistant: () => void
  clearPendingPrompt: () => void
  addTicket: (input: NewTicketInput) => OpsTicket
  updateTicketStatus: (id: string, status: TicketStatus) => void
  updateTicketReply: (id: string, reply: string) => void
}

const OperationsContext = React.createContext<OperationsContextValue | null>(null)

function pickId(category: string, fallbackIdx: number): string {
  return PRODUCTS.find((p) => p.category === category)?.id ?? PRODUCTS[fallbackIdx]?.id ?? PRODUCTS[0].id
}

const SEED_TICKETS: OpsTicket[] = [
  {
    id: 'OPS-4821',
    source: 'Consultation',
    name: 'Marcus Vance',
    email: 'mvance@desertfleetops.com',
    vehicle: '14x Ram 2500 Utility Trucks',
    subject: 'Fleet / Military Quote',
    message:
      'Need volume pricing for 14 commercial utility trucks — portable magnetic LED work lights plus DOT headlight upgrades for night road crews.',
    submittedAt: '12 min ago',
    status: 'New',
    category: 'Fleet / Military',
    priority: 'High',
    aiSummary:
      'High-value commercial RFQ for 14 utility trucks requesting DOT headlights and portable magnetic work lights. Flagged for tier pricing.',
    estimatedValue: '$18,400 est.',
    assignedTo: 'Fleet & Tactical Team',
    recommendedProductIds: [pickId('industrial-lights', 0), pickId('headlights', 1)],
    draftReply:
      'Hi Marcus,\n\nThanks for reaching out about outfitting your 14 Ram 2500 utility trucks. Our Fleet & Tactical Team has queued tier pricing on our DOT LED headlights and magnetic industrial work lights.\n\nAre you aiming for Q1 delivery? We can walk through specs on a quick call at (909) 673-1900.\n\nBest,\nDelta Tech Industries — Chino, CA',
  },
  {
    id: 'OPS-4819',
    source: 'Consultation',
    name: 'Elena Rostova',
    email: 'elena.r@example.com',
    vehicle: '2024 Jeep Wrangler JL',
    subject: 'Horizon Light Bar Setup',
    message:
      'Looking for switchback amber/white halo light bar options and matching roof mount brackets for weekend trail runs.',
    submittedAt: '48 min ago',
    status: 'New',
    category: 'Light Bar Setup',
    priority: 'Medium',
    aiSummary:
      'Retail off-road customer inquiring about switchback halo Horizon light bar fitment and roof mounting for a 2024 Wrangler JL.',
    estimatedValue: '$1,900 est.',
    assignedTo: 'Fitment Engineering',
    recommendedProductIds: [pickId('light-bars', 0)],
    draftReply:
      'Hi Elena,\n\nGreat choice on the 2024 Wrangler JL! Our Horizon LED Light Bar with white/amber switchback halos is a direct modular match.\n\nLet us know if you prefer a combo spot/flood or long-range spot beam pattern and we will send your fitment sheet.\n\nBest,\nDelta Tech Industries — Chino, CA',
  },
  {
    id: 'OPS-4815',
    source: 'Contact',
    name: 'Devon Brooks',
    email: 'dbrooks@apexoffroad.com',
    subject: 'Authorized Dealer Inquiry — Phoenix, AZ',
    message:
      'We operate a 6-bay Jeep & truck off-road shop in Phoenix and want to become an authorized Delta Lights installer and reseller.',
    submittedAt: '2 hrs ago',
    status: 'Reviewed',
    category: 'Dealer Inquiry',
    priority: 'High',
    aiSummary:
      'B2B partner lead: 6-bay off-road installer in Phoenix seeking authorized dealer onboarding and wholesale account setup.',
    estimatedValue: 'Partner Lead',
    assignedTo: 'Dealer Relations',
    recommendedProductIds: [pickId('light-bars', 0), pickId('headlights', 1)],
    draftReply:
      'Hi Devon,\n\nWe would love to explore an authorized dealer partnership with Apex Off-Road in Phoenix. I have attached our dealer onboarding summary and wholesale tier structure.\n\nWhen works best this week for a 15-minute intro call?\n\nBest,\nDelta Tech Industries — Chino, CA',
  },
  {
    id: 'OPS-4808',
    source: 'Consultation',
    name: 'Ray Callahan',
    email: 'ray.c@example.com',
    vehicle: '1969 Chevy C10',
    subject: 'Classic Restoration Lighting',
    message:
      'Upgrading original sealed beams to modern DOT-compliant LED headlights while keeping a clean classic front look.',
    submittedAt: '5 hrs ago',
    status: 'Replied',
    category: 'Restoration',
    priority: 'Medium',
    aiSummary:
      'Classic restoration build (1969 Chevy C10) looking for direct-fit LED headlight conversion without modifying factory buckets.',
    estimatedValue: '$650 est.',
    assignedTo: 'Classic Tech Desk',
    recommendedProductIds: [pickId('accessories', 0), pickId('headlights', 0)],
    draftReply:
      'Hi Ray,\n\nOur direct-fit restoration kits drop right into classic C10 housings with zero cutting while delivering modern DOT LED output.\n\nCall us at (909) 673-1900 if you want to confirm harness compatibility.\n\nBest,\nDelta Tech Industries — Chino, CA',
  },
  {
    id: 'OPS-4802',
    source: 'Contact',
    name: 'Jordan Kim',
    email: 'jkim@example.com',
    subject: 'Warranty replacement bracket question',
    message:
      'Need a replacement stainless mounting bolt kit for an older auxiliary driving light set purchased three years ago.',
    submittedAt: 'Yesterday',
    status: 'New',
    category: 'Support',
    priority: 'Low',
    aiSummary:
      'After-sales hardware request for replacement mounting kit on existing auxiliary lights. Routed to Customer Support.',
    estimatedValue: 'Service Case',
    assignedTo: 'Customer Support',
    recommendedProductIds: [],
    draftReply:
      'Hi Jordan,\n\nWe are happy to help get you replacement mounting hardware. Could you share a quick photo or the part number stamped on the housing so we pull the exact bolt kit?\n\nBest,\nDelta Tech Industries — Chino, CA',
  },
]

export function OperationsProvider({ children }: { children: React.ReactNode }) {
  const [tickets, setTickets] = React.useState<OpsTicket[]>(SEED_TICKETS)
  const [isAssistantOpen, setIsAssistantOpen] = React.useState(false)
  const [pendingPrompt, setPendingPrompt] = React.useState<string | null>(null)

  const openAssistant = React.useCallback((prompt?: string) => {
    if (prompt) setPendingPrompt(prompt)
    setIsAssistantOpen(true)
  }, [])

  const closeAssistant = React.useCallback(() => {
    setIsAssistantOpen(false)
  }, [])

  const clearPendingPrompt = React.useCallback(() => {
    setPendingPrompt(null)
  }, [])

  const addTicket = React.useCallback((input: NewTicketInput): OpsTicket => {
    const analysis = analyzeTicketInput(input)
    const ticket: OpsTicket = {
      id: input.id ?? `OPS-${Math.floor(4900 + Math.random() * 900)}`,
      source: input.source,
      name: input.name.trim() || 'Website Visitor',
      email: input.email.trim() || 'no-email@example.com',
      vehicle: input.vehicle?.trim() || undefined,
      subject: input.subject?.trim() || input.serviceType?.trim() || analysis.category,
      message:
        input.message?.trim() ||
        `${input.serviceType ?? 'Inquiry'} submitted via Delta Lights app.`,
      submittedAt: 'Just now',
      status: 'New',
      isLiveSubmission: true,
      ...analysis,
    }
    setTickets((prev) => [ticket, ...prev])
    return ticket
  }, [])

  const updateTicketStatus = React.useCallback((id: string, status: TicketStatus) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status } : t)),
    )
  }, [])

  const updateTicketReply = React.useCallback((id: string, reply: string) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, draftReply: reply } : t)),
    )
  }, [])

  const newCount = React.useMemo(
    () => tickets.filter((t) => t.status === 'New').length,
    [tickets],
  )

  return (
    <OperationsContext.Provider
      value={{
        tickets,
        newCount,
        isAssistantOpen,
        pendingPrompt,
        openAssistant,
        closeAssistant,
        clearPendingPrompt,
        addTicket,
        updateTicketStatus,
        updateTicketReply,
      }}
    >
      {children}
    </OperationsContext.Provider>
  )
}

export function useOperations(): OperationsContextValue {
  const ctx = React.useContext(OperationsContext)
  if (!ctx) throw new Error('useOperations must be used within OperationsProvider')
  return ctx
}
