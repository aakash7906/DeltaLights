import * as React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Clock, Mail, MapPin, Phone, Sparkles } from 'lucide-react'
import { BRAND } from '@/data/brand'
import { DEALERS } from '@/data/catalog'
import { useOperations } from '@/context/OperationsContext'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, Input, Textarea } from '@/components/ui/primitives'

export function ContactPage() {
  const { addTicket } = useOperations()
  const [name, setName] = React.useState('')
  const [email, setEmail] = React.useState('')
  const [subject, setSubject] = React.useState('')
  const [message, setMessage] = React.useState('')
  const [submitted, setSubmitted] = React.useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    addTicket({
      source: 'Contact',
      name,
      email,
      subject: subject || 'General Inquiry',
      message,
    })
    setSubmitted(true)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Contact & Dealers</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Reach our Chino, CA headquarters or find an authorized dealer
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        {/* Form */}
        <Card className="p-5 sm:p-7 lg:col-span-3">
          {submitted ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                <CheckCircle2 className="h-6 w-6 text-success" />
              </div>
              <h2 className="mt-4 text-lg font-semibold">Message Received</h2>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Thanks, {name || 'there'}. Our team typically responds within one business day. (Simulated prototype submission.)
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                Auto-routed in AI Operations Hub
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <Link to="/operations">
                  <Button variant="outline">View in AI Ops Hub</Button>
                </Link>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setSubmitted(false)
                    setName('')
                    setEmail('')
                    setSubject('')
                    setMessage('')
                  }}
                >
                  Send Another Message
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <h2 className="text-base font-semibold">Send an inquiry</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <Input
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <Input
                  type="text"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <Input
                placeholder="Subject (e.g. Part #, dealer inquiry)"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
              <Textarea
                placeholder="How can we help?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <Button type="submit" size="lg" className="w-full sm:w-auto">
                Send Message
              </Button>
            </form>
          )}
        </Card>

        {/* Direct info */}
        <div className="space-y-4 lg:col-span-2">
          <Card className="space-y-4 p-5 sm:p-6">
            <h2 className="text-base font-semibold">{BRAND.legalName}</h2>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-foreground" />
                <span>
                  {BRAND.address}
                  <br />
                  {BRAND.cityStateZip}
                </span>
              </p>
              <a
                href={BRAND.phoneHref}
                className="flex items-center gap-3 hover:text-foreground"
              >
                <Phone className="h-4 w-4 shrink-0 text-foreground" />
                <span>{BRAND.phone}</span>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="flex items-center gap-3 hover:text-foreground"
              >
                <Mail className="h-4 w-4 shrink-0 text-foreground" />
                <span>{BRAND.email}</span>
              </a>
              <p className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-foreground" />
                <span>{BRAND.hours}</span>
              </p>
            </div>
          </Card>

          <Card className="p-5 sm:p-6">
            <h2 className="text-base font-semibold">Locations</h2>
            <div className="mt-4 divide-y divide-border">
              {DEALERS.map((d) => (
                <div key={d.id} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-foreground">{d.name}</span>
                    <Badge variant={d.type === 'Headquarters' ? 'accent' : 'secondary'}>
                      {d.type === 'Headquarters' ? 'HQ' : d.type === 'Installer' ? 'Installer' : 'Dealer'}
                    </Badge>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {d.address} · {d.phone}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
