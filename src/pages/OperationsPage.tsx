import * as React from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react'
import { PRODUCTS } from '@/data/catalog'
import {
  useOperations,
  type OpsTicket,
  type TicketStatus,
} from '@/context/OperationsContext'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, Textarea } from '@/components/ui/primitives'
import { cn } from '@/lib/utils'

const STATUS_FILTERS: Array<'All' | TicketStatus> = [
  'All',
  'New',
  'Reviewed',
  'Replied',
]

function priorityBadgeVariant(
  priority: OpsTicket['priority'],
): 'accent' | 'warning' | 'secondary' {
  if (priority === 'High') return 'accent'
  if (priority === 'Medium') return 'warning'
  return 'secondary'
}

function statusBadgeVariant(
  status: TicketStatus,
): 'default' | 'outline' | 'success' {
  if (status === 'New') return 'default'
  if (status === 'Replied') return 'success'
  return 'outline'
}

export function OperationsPage() {
  const {
    tickets,
    newCount,
    openAssistant,
    updateTicketStatus,
    updateTicketReply,
  } = useOperations()

  const [statusFilter, setStatusFilter] = React.useState<'All' | TicketStatus>('All')
  const [selectedTicketId, setSelectedTicketId] = React.useState<string | null>(null)
  const [draftText, setDraftText] = React.useState('')
  const [copied, setCopied] = React.useState(false)

  const filteredTickets = React.useMemo(
    () =>
      statusFilter === 'All'
        ? tickets
        : tickets.filter((t) => t.status === statusFilter),
    [tickets, statusFilter],
  )

  const highPriorityCount = React.useMemo(
    () => tickets.filter((t) => t.priority === 'High').length,
    [tickets],
  )

  const selectedTicket = React.useMemo(
    () => tickets.find((t) => t.id === selectedTicketId) ?? null,
    [tickets, selectedTicketId],
  )

  const openDraft = (ticket: OpsTicket) => {
    setSelectedTicketId(ticket.id)
    setDraftText(ticket.draftReply)
    setCopied(false)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(draftText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  const handleMarkReplied = () => {
    if (!selectedTicket) return
    updateTicketReply(selectedTicket.id, draftText)
    updateTicketStatus(selectedTicket.id, 'Replied')
    setSelectedTicketId(null)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
            <Sparkles className="h-3.5 w-3.5" />
            Internal Operations Demo
          </p>
          <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
            AI Operations Hub
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Auto-triaged consultations, fleet RFQs, and dealer inquiries with AI-drafted replies
          </p>
        </div>

        <Button
          onClick={() => openAssistant('Fleet quote for 10 work lights')}
          className="w-full sm:w-auto"
        >
          <Sparkles className="h-4 w-4 text-accent" />
          Ask Delta AI
        </Button>
      </div>

      {/* KPI Strip */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] font-medium">Active Queue</span>
            <Mail className="h-4 w-4" />
          </div>
          <p className="mt-2 text-2xl font-bold text-foreground">
            {tickets.length}
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            {newCount} awaiting review
          </p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] font-medium">High Priority</span>
            <Zap className="h-4 w-4 text-accent" />
          </div>
          <p className="mt-2 text-2xl font-bold text-foreground">
            {highPriorityCount}
          </p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Fleet & dealer leads
          </p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] font-medium">AI Triage Speed</span>
            <Sparkles className="h-4 w-4" />
          </div>
          <p className="mt-2 text-2xl font-bold text-foreground">&lt; 1s</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Auto-categorized & routed
          </p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] font-medium">Teams Connected</span>
            <Users className="h-4 w-4" />
          </div>
          <p className="mt-2 text-2xl font-bold text-foreground">4</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">
            Fleet · Fitment · Dealer · Support
          </p>
        </Card>
      </div>

      {/* Live Demo Notice */}
      <div className="mt-5 flex flex-col gap-2 rounded-xl border border-border bg-surface-subtle px-4 py-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>
          <strong className="font-semibold text-foreground">Live workflow demo:</strong>{' '}
          Submit a form on Fitment or Contact — it is auto-classified, prioritized, and queued here with a ready-to-send reply.
        </span>
        <div className="flex shrink-0 gap-3 font-medium text-foreground">
          <Link to="/consultation" className="inline-flex items-center gap-1 hover:underline">
            Fitment <ArrowRight className="h-3 w-3" />
          </Link>
          <Link to="/contact" className="inline-flex items-center gap-1 hover:underline">
            Contact <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* Status Filter Pills */}
      <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        {STATUS_FILTERS.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={cn(
              'shrink-0 cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors',
              statusFilter === st
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:bg-secondary',
            )}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Ticket List */}
      <div className="mt-5 space-y-4">
        {filteredTickets.map((ticket) => {
          const recommendedProducts = ticket.recommendedProductIds
            .map((id) => PRODUCTS.find((p) => p.id === id))
            .filter((p): p is NonNullable<typeof p> => Boolean(p))

          return (
            <Card key={ticket.id} className="p-4 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold text-muted-foreground">
                      {ticket.id}
                    </span>
                    <Badge variant={priorityBadgeVariant(ticket.priority)}>
                      {ticket.priority} Priority
                    </Badge>
                    <Badge variant="outline">{ticket.category}</Badge>
                    <Badge variant={statusBadgeVariant(ticket.status)}>
                      {ticket.status}
                    </Badge>
                    {ticket.isLiveSubmission && (
                      <Badge variant="success">Live</Badge>
                    )}
                  </div>

                  <h2 className="mt-2 text-base font-semibold text-foreground">
                    {ticket.subject}
                  </h2>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {ticket.name} ({ticket.email})
                    {ticket.vehicle ? ` · ${ticket.vehicle}` : ''} · {ticket.submittedAt}
                  </p>
                </div>

                <div className="shrink-0 sm:text-right">
                  <p className="text-sm font-semibold text-foreground">
                    {ticket.estimatedValue}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Routed: {ticket.assignedTo}
                  </p>
                </div>
              </div>

              {/* AI Summary Box */}
              <div className="mt-3.5 rounded-xl border border-border bg-surface-subtle p-3.5">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
                  <Sparkles className="h-3.5 w-3.5 text-accent" />
                  AI Summary & Routing Brief
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {ticket.aiSummary}
                </p>

                {recommendedProducts.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-medium text-muted-foreground">
                      Suggested SKUs:
                    </span>
                    {recommendedProducts.map((p) => (
                      <Link
                        key={p.id}
                        to={`/product/${p.slug}`}
                        className="inline-flex items-center rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium text-foreground hover:bg-secondary"
                      >
                        {p.shortName} · #{p.partNumber}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Original Message */}
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                “{ticket.message}”
              </p>

              {/* Actions */}
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3.5">
                <Button size="sm" onClick={() => openDraft(ticket)}>
                  <Send className="h-3.5 w-3.5" />
                  Review AI Reply
                </Button>
                {ticket.status === 'New' && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateTicketStatus(ticket.id, 'Reviewed')}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Mark Reviewed
                  </Button>
                )}
              </div>
            </Card>
          )
        })}

        {filteredTickets.length === 0 && (
          <Card className="p-8 text-center">
            <p className="text-sm font-medium text-foreground">
              No tickets in “{statusFilter}”
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-3"
              onClick={() => setStatusFilter('All')}
            >
              Show All Tickets
            </Button>
          </Card>
        )}
      </div>

      {/* AI Draft Reply Modal */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-inverted/50 backdrop-blur-xs"
            onClick={() => setSelectedTicketId(null)}
          />
          <div className="relative z-10 w-full max-w-lg rounded-2xl border border-border bg-background p-5 shadow-2xl sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent">
                  <Sparkles className="h-3.5 w-3.5" />
                  AI-Drafted Reply
                </p>
                <h3 className="mt-0.5 text-base font-semibold text-foreground">
                  {selectedTicket.name} — {selectedTicket.subject}
                </h3>
                <p className="text-xs text-muted-foreground">
                  To: {selectedTicket.email} · {selectedTicket.assignedTo}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedTicketId(null)}
                aria-label="Close reply draft"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <Textarea
              className="mt-4 min-h-[200px] text-xs leading-relaxed sm:text-sm"
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
            />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <Button variant="outline" size="sm" onClick={handleCopy}>
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-success" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy Draft
                  </>
                )}
              </Button>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedTicketId(null)}
                >
                  Cancel
                </Button>
                <Button size="sm" onClick={handleMarkReplied}>
                  <Send className="h-3.5 w-3.5" />
                  Send & Mark Replied
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
