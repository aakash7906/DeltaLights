import { BRAND } from '@/data/brand'
import { DEALERS, GALLERY_PROJECTS, PRODUCTS } from '@/data/catalog'
import type { Product } from '@/types'

export interface AssistantAction {
  label: string
  to?: string
  prompt?: string
}

export interface AssistantResponse {
  text: string
  tag: string
  products: Product[]
  actions: AssistantAction[]
}

export const QUICK_PROMPTS = [
  'Jeep Wrangler JL headlights',
  'Horizon LED light bars',
  'Fleet quote for 10 work lights',
  'Authorized dealers & hours',
  'Classic Chevy restoration kit',
]

function scoreProduct(product: Product, tokens: string[], raw: string): number {
  let score = 0
  const haystack = [
    product.name,
    product.shortName,
    product.partNumber,
    product.categoryLabel,
    product.category,
    product.summary,
    ...product.fitment,
    ...product.highlights,
    ...Object.values(product.specs),
  ]
    .join(' ')
    .toLowerCase()

  if (raw.includes(product.partNumber.toLowerCase())) score += 12
  if (raw.includes(product.shortName.toLowerCase())) score += 8

  for (const token of tokens) {
    if (token.length < 2) continue
    if (haystack.includes(token)) score += 2
    if (product.fitment.some((f) => f.toLowerCase().includes(token))) score += 3
    if (product.categoryLabel.toLowerCase().includes(token)) score += 3
  }

  return score
}

export function generateAssistantReply(input: string): AssistantResponse {
  const raw = input.trim().toLowerCase()
  const tokens = raw
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2)

  // Fleet / Bulk Quote Intent
  if (
    /fleet|bulk|volume|quote|rfq|commercial|contractor|trucks?\b|10\s|12\s|20\s/.test(
      raw,
    )
  ) {
    const isWork = /work|industrial|magnetic|portable|utility/.test(raw)
    const isMilitary = /military|tactical|armor/.test(raw)
    const candidates = PRODUCTS.filter((p) => {
      if (isMilitary) return p.category === 'military'
      if (isWork) return p.category === 'industrial-lights'
      return (
        p.category === 'industrial-lights' ||
        p.category === 'headlights' ||
        p.category === 'light-bars'
      )
    }).slice(0, 3)

    const qtyMatch = raw.match(/\b(\d{1,3})\b/)
    const qty = qtyMatch ? Number(qtyMatch[1]) : 10
    const primary = candidates[0] ?? PRODUCTS[0]
    const estTotal = primary ? primary.price * qty : 0

    return {
      text: `For a fleet/commercial order (~${qty} units), I recommend starting with our ${candidates
        .map((c) => c.shortName)
        .join(', ')}. Based on ${qty}x ${primary.shortName}, list estimate is $${estTotal.toLocaleString(
        'en-US',
        { minimumFractionDigits: 0, maximumFractionDigits: 0 },
      )} before volume fleet pricing. You can add items to your bag or book a Fleet Quote for discounted tier pricing.`,
      tag: 'Fleet Estimator',
      products: candidates,
      actions: [
        { label: 'Book Fleet Quote', to: '/consultation' },
        { label: 'Open AI Ops Hub', to: '/operations' },
      ],
    }
  }

  // Dealer / Location / Hours Intent
  if (/dealer|where|address|location|chino|phone|call|hours|contact|store/.test(raw)) {
    const dealerList = DEALERS.slice(0, 3)
      .map((d) => `${d.name} (${d.city}, ${d.state})`)
      .join(' · ')
    return {
      text: `${BRAND.legalName} HQ is located at ${BRAND.address}, ${BRAND.cityStateZip}. Call ${BRAND.phone} (${BRAND.hours}). Top locations: ${dealerList}.`,
      tag: 'Dealer Lookup',
      products: [],
      actions: [
        { label: 'View All Dealers', to: '/contact' },
        { label: 'Book Fitment Call', to: '/consultation' },
      ],
    }
  }

  // Brand / Heritage / Made in USA / DOT
  if (/warranty|dot|1978|about|made in usa|california|history|who/.test(raw)) {
    return {
      text: `Delta Lights (${BRAND.legalName}) has engineered precision automotive lighting since ${BRAND.since} in California. We offer 500+ active models — DOT-compliant headlights, Horizon LED light bars, military, and industrial systems — backed by factory support out of Chino, CA.`,
      tag: 'Brand & Specs',
      products: PRODUCTS.filter((p) => p.featured).slice(0, 2),
      actions: [
        { label: 'About Delta Lights', to: '/about' },
        { label: 'Browse Full Catalog', to: '/shop' },
      ],
    }
  }

  // Gallery / Build Inspiration
  if (/gallery|build|photo|example|inspiration|look like|installed/.test(raw)) {
    const sampleBuilds = GALLERY_PROJECTS.slice(0, 2)
      .map((g) => `${g.title} (${g.vehicle})`)
      .join(' and ')
    return {
      text: `You can explore real customer installations in our Build Gallery — including ${sampleBuilds}. Each build links directly to the exact Delta Lights hardware used.`,
      tag: 'Build Matcher',
      products: PRODUCTS.filter((p) => p.featured).slice(0, 2),
      actions: [
        { label: 'Open Build Gallery', to: '/gallery' },
        { label: 'Shop Featured', to: '/shop' },
      ],
    }
  }

  // General Product & Fitment Search
  const ranked = PRODUCTS.map((p) => ({ product: p, score: scoreProduct(p, tokens, raw) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => item.product)

  if (ranked.length > 0) {
    const fitLabel = ranked[0].fitment.slice(0, 2).join(', ')
    return {
      text: `I found ${ranked.length} strong match${ranked.length > 1 ? 'es' : ''} in our catalog. Top recommendation: ${ranked[0].name} (Part #${ranked[0].partNumber}), compatible with ${fitLabel}. Tap any card to view specs or add directly to your quote bag.`,
      tag: 'Fitment Match',
      products: ranked,
      actions: [
        { label: 'Book Fitment Check', to: '/consultation' },
        { label: 'View All Products', to: '/shop' },
      ],
    }
  }

  // Fallback with helpful suggestions
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 2)
  return {
    text: `I can match direct-fit headlights, Horizon LED light bars, industrial work lights, military kits, or draft a fleet quote. Tell me your vehicle (e.g., "2024 Jeep Wrangler JL") or lighting goal, and I'll narrow down the exact SKUs.`,
    tag: 'AI Assistant',
    products: featured,
    actions: [
      { label: 'Book Fitment Check', to: '/consultation' },
      { label: 'Explore Shop', to: '/shop' },
    ],
  }
}

export interface TicketAnalysis {
  category:
    | 'Fleet / Military'
    | 'Fitment Check'
    | 'Light Bar Setup'
    | 'Restoration'
    | 'Dealer Inquiry'
    | 'Support'
  priority: 'High' | 'Medium' | 'Low'
  aiSummary: string
  estimatedValue: string
  assignedTo: string
  recommendedProductIds: string[]
  draftReply: string
}

export function analyzeTicketInput(params: {
  source: 'Consultation' | 'Contact'
  name: string
  email: string
  serviceType?: string
  vehicle?: string
  subject?: string
  message?: string
}): TicketAnalysis {
  const combined = [
    params.serviceType ?? '',
    params.vehicle ?? '',
    params.subject ?? '',
    params.message ?? '',
  ]
    .join(' ')
    .toLowerCase()

  const firstName = params.name.trim().split(/\s+/)[0] || 'there'
  const vehicleLabel = params.vehicle?.trim() || 'your vehicle'

  let category: TicketAnalysis['category'] = 'Fitment Check'
  let priority: TicketAnalysis['priority'] = 'Medium'
  let assignedTo = 'Fitment Engineering'
  let estimatedValue = '$1,250 est.'
  let recommendedProductIds: string[] = ['p1513']

  if (/fleet|military|tactical|bulk|volume|commercial|10|12|15|20/.test(combined)) {
    category = 'Fleet / Military'
    priority = 'High'
    assignedTo = 'Fleet & Tactical Team'
    estimatedValue = '$12,000+ est.'
    recommendedProductIds = ['p1513', 'p934']
  } else if (/dealer|distributor|wholesale|reseller|install/.test(combined)) {
    category = 'Dealer Inquiry'
    priority = 'High'
    assignedTo = 'Dealer Relations'
    estimatedValue = 'Partner Lead'
    recommendedProductIds = ['p1513']
  } else if (/classic|chevy|mustang|restoration|sealed beam|196|197/.test(combined)) {
    category = 'Restoration'
    priority = 'Medium'
    assignedTo = 'Classic Tech Desk'
    estimatedValue = '$890 est.'
    recommendedProductIds = PRODUCTS.filter((p) => p.category === 'accessories' || p.category === 'headlights')
      .slice(0, 2)
      .map((p) => p.id)
  } else if (/horizon|light bar|roof|halo|beam/.test(combined)) {
    category = 'Light Bar Setup'
    priority = 'Medium'
    assignedTo = 'Fitment Engineering'
    estimatedValue = '$1,850 est.'
    recommendedProductIds = PRODUCTS.filter((p) => p.category === 'light-bars')
      .slice(0, 2)
      .map((p) => p.id)
  } else if (/warranty|issue|broken|return|order|part #|support/.test(combined)) {
    category = 'Support'
    priority = 'Low'
    assignedTo = 'Customer Support'
    estimatedValue = 'Service Case'
    recommendedProductIds = []
  } else {
    category = 'Fitment Check'
    priority = 'Medium'
    assignedTo = 'Fitment Engineering'
    estimatedValue = '$1,100 est.'
    recommendedProductIds = PRODUCTS.filter((p) => p.category === 'headlights' || p.category === 'light-bars')
      .slice(0, 2)
      .map((p) => p.id)
  }

  const recProducts = recommendedProductIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p))

  const recNames =
    recProducts.length > 0
      ? recProducts.map((p) => `${p.shortName} (${p.partNumber})`).join(' and ')
      : 'our direct-fit catalog options'

  const topic = params.serviceType || params.subject || category
  const aiSummary = `${params.source} classified as ${category} (${priority} priority). ${
    params.vehicle ? `Vehicle: ${params.vehicle}. ` : ''
  }Suggested prep: ${recNames}.`

  const draftReply = `Hi ${firstName},\n\nThanks for reaching out to Delta Lights regarding ${topic}${
    params.vehicle ? ` for ${vehicleLabel}` : ''
  }. Our ${assignedTo} has reviewed your request and prepared ${recNames} as the best starting match.\n\nReply with any mounting or beam preferences, or call us at ${BRAND.phone} (${BRAND.hours}) so we can finalize your quote.\n\nBest regards,\n${BRAND.legalName} — Chino, CA`

  return {
    category,
    priority,
    aiSummary,
    estimatedValue,
    assignedTo,
    recommendedProductIds: recProducts.map((p) => p.id),
    draftReply,
  }
}
