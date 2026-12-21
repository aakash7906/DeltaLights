import * as React from 'react'
import { Link } from 'react-router-dom'
import {
  Car,
  ChevronRight,
  Info,
  Mail,
  MapPin,
  Pencil,
  Phone,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import { BRAND } from '@/data/brand'
import { useCart } from '@/context/CartContext'
import { useOperations } from '@/context/OperationsContext'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, Input } from '@/components/ui/primitives'

interface ProfileData {
  name: string
  email: string
  vehicle: string
  location: string
}

const INITIAL_PROFILE: ProfileData = {
  name: 'Alex Morgan',
  email: 'alex.morgan@example.com',
  vehicle: 'Jeep Wrangler JL',
  location: 'Chino, CA',
}

export function ProfilePage() {
  const { totalCount, openCart } = useCart()
  const { newCount, openAssistant } = useOperations()
  const [profile, setProfile] = React.useState<ProfileData>(INITIAL_PROFILE)
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState<ProfileData>(INITIAL_PROFILE)

  const openEdit = () => {
    setDraft(profile)
    setEditing(true)
  }

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault()
    setProfile({
      name: draft.name.trim() || profile.name,
      email: draft.email.trim() || profile.email,
      vehicle: draft.vehicle.trim() || profile.vehicle,
      location: draft.location.trim() || profile.location,
    })
    setEditing(false)
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-6 sm:px-6 sm:py-10">



      {/* Main Profile Summary Card */}
      <Card className="overflow-hidden rounded-2xl shadow-xs">
        <div className="flex items-center gap-4 p-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-secondary text-foreground">
            <User className="h-7 w-7 text-foreground/80" />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="truncate text-xl font-semibold text-foreground">
              {profile.name}
            </h2>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {profile.email}
            </p>
          </div>

          <button
            type="button"
            onClick={openEdit}
            aria-label="Edit profile"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-surface-subtle text-foreground transition-colors hover:bg-secondary"
          >
            <Pencil className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border px-5 py-3.5 text-xs">
          <span className="inline-flex min-w-0 items-center gap-2 font-medium text-muted-foreground">
            <Car className="h-4 w-4 shrink-0 text-accent" />
            <span className="truncate">{profile.vehicle}</span>
          </span>
          <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-foreground">
            <MapPin className="h-4 w-4 text-accent" />
            {profile.location}
          </span>
        </div>
      </Card>

      {/* Stacked Navigation Menu Card (Pages not in bottom tab bar + key actions) */}
      <Card className="mt-5 divide-y divide-border overflow-hidden rounded-2xl shadow-xs">
        <button
          type="button"
          onClick={openCart}
          className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-subtle"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
            <ShoppingBag className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">My Bag</p>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {totalCount === 0
                ? 'No items added yet'
                : `${totalCount} item${totalCount === 1 ? '' : 's'} ready for quote`}
            </p>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
        </button>


        <Link
          to="/operations"
          className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-surface-subtle"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
            <Sparkles className="h-5 w-5 text-accent" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-foreground">AI Operations Hub</p>
              {newCount > 0 && (
                <Badge variant="accent" className="px-2 py-0 text-[10px]">
                  {newCount} new
                </Badge>
              )}
            </div>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              Auto-triaged leads, fleet RFQs & AI reply drafts
            </p>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
        </Link>

        <button
          type="button"
          onClick={() => openAssistant()}
          className="flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-subtle"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
            <Sparkles className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">Delta AI Assistant</p>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              Instant fitment matching & fleet estimates
            </p>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
        </button>

        <Link
          to="/about"
          className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-surface-subtle"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
            <Info className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">About Delta Lights</p>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {BRAND.tagline} · Since {BRAND.since}
            </p>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
        </Link>

        <Link
          to="/contact"
          className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-surface-subtle"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
            <Mail className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">Contact & Dealers</p>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {BRAND.phone} · {BRAND.hours}
            </p>
          </div>
          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
        </Link>
      </Card>

      {/* Quick Call Card */}
      <Card className="mt-5 flex items-center justify-between gap-4 rounded-2xl p-4 shadow-xs">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-foreground">{BRAND.legalName}</p>
          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
            {BRAND.address}, {BRAND.cityStateZip}
          </p>
        </div>
        <a
          href={BRAND.phoneHref}
          aria-label={`Call ${BRAND.phone}`}
          className="flex h-10 shrink-0 items-center gap-2 rounded-full bg-primary px-4 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <Phone className="h-3.5 w-3.5" />
          Call HQ
        </a>
      </Card>

      {/* Edit Profile Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-inverted/50 backdrop-blur-xs"
            onClick={() => setEditing(false)}
          />
          <form
            onSubmit={saveEdit}
            noValidate
            className="relative z-10 w-full max-w-sm rounded-2xl border border-border bg-background p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3">
              <h3 className="text-base font-semibold">Edit Profile</h3>
              <button
                type="button"
                onClick={() => setEditing(false)}
                aria-label="Close"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3">
              <Input
                placeholder="Full name"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
              <Input
                type="text"
                placeholder="Email address"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
              />
              <Input
                placeholder="Vehicle (e.g. Jeep Wrangler JL)"
                value={draft.vehicle}
                onChange={(e) => setDraft({ ...draft, vehicle: e.target.value })}
              />
              <Input
                placeholder="Location (e.g. Chino, CA)"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
              />
            </div>
            <div className="mt-5 flex gap-2.5">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setEditing(false)}
              >
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                Save
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
