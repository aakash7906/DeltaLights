import * as React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, Clock, Sparkles, Wrench } from 'lucide-react'
import { useOperations } from '@/context/OperationsContext'
import { Button } from '@/components/ui/button'
import { Card, Input, Textarea } from '@/components/ui/primitives'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

const SERVICES = [
  {
    id: 'fitment',
    title: 'Vehicle Fitment Check',
    detail: 'Confirm direct-fit headlights, brackets & wiring.',
    duration: '15 min',
  },
  {
    id: 'custom-bar',
    title: 'Horizon Light Bar Setup',
    detail: 'Configure halo color, beam pattern & roof mount.',
    duration: '20 min',
  },
  {
    id: 'fleet',
    title: 'Fleet / Military Quote',
    detail: 'Volume pricing for industrial & tactical vehicles.',
    duration: '30 min',
  },
  {
    id: 'classic',
    title: 'Classic Restoration Lighting',
    detail: 'Upgrade sealed beams to DOT LED halo systems.',
    duration: '20 min',
  },
]

const TIMES = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM']

export function ConsultationPage() {
  const { addTicket } = useOperations()
  const [step, setStep] = React.useState<1 | 2 | 3 | 4>(1)
  const [serviceId, setServiceId] = React.useState(SERVICES[0].id)
  const [vehicleYear, setVehicleYear] = React.useState('')
  const [vehicleMake, setVehicleMake] = React.useState('')
  const [vehicleModel, setVehicleModel] = React.useState('')
  const [date, setDate] = React.useState('')
  const [time, setTime] = React.useState(TIMES[0])
  const [name, setName] = React.useState('')
  const [email, setEmail] = React.useState('')
  const [phone, setPhone] = React.useState('')
  const [notes, setNotes] = React.useState('')
  const [refId, setRefId] = React.useState('')

  const selectedService = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0]

  const goStep2 = () => setStep(2)

  const goStep3 = () => setStep(3)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const generatedId = `FIT-${Math.floor(10000 + Math.random() * 90000)}`
    const vehicle = [vehicleYear, vehicleMake, vehicleModel].filter(Boolean).join(' ')
    addTicket({
      id: generatedId,
      source: 'Consultation',
      name,
      email,
      serviceType: selectedService.title,
      vehicle: vehicle || undefined,
      message: notes || `${selectedService.title} requested${date ? ` for ${date} at ${time} PST` : ''}.`,
    })
    setRefId(generatedId)
    setStep(4)
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
          Lighting Specialists
        </p>
        <h1 className="mt-1.5 text-2xl font-bold sm:text-3xl">
          Book a Fitment Consultation
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Free guidance from our Chino, CA engineering team
        </p>
      </div>

      {/* Stepper */}
      {step < 4 && (
        <div className="mx-auto mt-7 flex max-w-sm items-center justify-between gap-2">
          {[1, 2, 3].map((n) => (
            <React.Fragment key={n}>
              <div
                className={cn(
                  'flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors',
                  step >= n
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-muted-foreground',
                )}
              >
                {n}
              </div>
              {n < 3 && (
                <div
                  className={cn(
                    'h-0.5 flex-1 rounded-full',
                    step > n ? 'bg-primary' : 'bg-border',
                  )}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      <Card className="mt-7 p-5 sm:p-7">
        {step === 1 && (
          <div>
            <h2 className="text-base font-semibold">1. Choose a consultation type</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {SERVICES.map((svc) => {
                const active = serviceId === svc.id
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setServiceId(svc.id)}
                    className={cn(
                      'flex cursor-pointer flex-col items-start rounded-xl border p-4 text-left transition-all',
                      active
                        ? 'border-primary bg-secondary'
                        : 'border-border bg-card hover:border-outline',
                    )}
                  >
                    <div className="flex w-full items-center justify-between">
                      <Wrench className="h-4 w-4 text-foreground" />
                      <span className="text-[11px] font-medium text-muted-foreground">
                        {svc.duration}
                      </span>
                    </div>
                    <span className="mt-2.5 text-sm font-semibold text-foreground">
                      {svc.title}
                    </span>
                    <span className="mt-1 text-xs text-muted-foreground">
                      {svc.detail}
                    </span>
                  </button>
                )
              })}
            </div>
            <Button size="lg" className="mt-6 w-full" onClick={goStep2}>
              Continue
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-base font-semibold">2. Vehicle & preferred time</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <Input
                placeholder="Year (e.g. 2024)"
                value={vehicleYear}
                onChange={(e) => setVehicleYear(e.target.value)}
              />
              <Input
                placeholder="Make (e.g. Jeep)"
                value={vehicleMake}
                onChange={(e) => setVehicleMake(e.target.value)}
              />
              <Input
                placeholder="Model (e.g. JL)"
                value={vehicleModel}
                onChange={(e) => setVehicleModel(e.target.value)}
              />
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  Preferred Date
                </label>
                <Input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                  Time Slot (PST)
                </label>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="flex h-11 w-full cursor-pointer items-center justify-between rounded-lg border border-input bg-background px-3.5 text-sm text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        {time}
                      </span>
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-44">
                    <DropdownMenuRadioGroup value={time} onValueChange={setTime}>
                      {TIMES.map((t) => (
                        <DropdownMenuRadioItem key={t} value={t}>
                          {t}
                        </DropdownMenuRadioItem>
                      ))}
                    </DropdownMenuRadioGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button variant="outline" size="lg" onClick={() => setStep(1)}>
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <Button size="lg" className="flex-1" onClick={goStep3}>
                Review & Details
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <form onSubmit={submit} noValidate>
            <h2 className="text-base font-semibold">3. Contact & summary</h2>

            <div className="mt-3 rounded-xl bg-surface-subtle p-3.5 text-xs">
              <p className="font-semibold text-foreground">{selectedService.title}</p>
              <p className="mt-0.5 text-muted-foreground">
                {[vehicleYear, vehicleMake, vehicleModel].filter(Boolean).join(' ') || 'Vehicle TBD'}
                {date ? ` · ${date} at ${time} PST` : ''}
              </p>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Input
                placeholder="Full name"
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
              className="mt-3"
              placeholder="Phone number (optional)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <Textarea
              className="mt-3"
              placeholder="Lighting goals or questions (optional)"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />

            <div className="mt-6 flex gap-3">
              <Button variant="outline" size="lg" onClick={() => setStep(2)}>
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <Button type="submit" size="lg" className="flex-1">
                Confirm Request
              </Button>
            </div>
          </form>
        )}

        {step === 4 && (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
              <CheckCircle2 className="h-7 w-7 text-success" />
            </div>
            <h2 className="mt-4 text-xl font-bold">Consultation Requested</h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Reference <span className="font-semibold text-foreground">{refId}</span> for{' '}
              {selectedService.title} on {date} at {time} PST.
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Auto-triaged in AI Operations Hub
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Simulated frontend booking — no real appointment was submitted.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              <Link to="/operations">
                <Button variant="outline">View in AI Ops Hub</Button>
              </Link>
              <Button
                onClick={() => {
                  setStep(1)
                  setNotes('')
                }}
              >
                Book Another Session
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}
