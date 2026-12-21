import { Link } from 'react-router-dom'
import { ArrowRight, Award, Flag, ShieldCheck, Wrench } from 'lucide-react'
import { BRAND } from '@/data/brand'
import { Button } from '@/components/ui/button'

const ICONS = [Flag, Wrench, ShieldCheck, Award]

export function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-14">
      <div className="max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
          Our Heritage
        </p>
        <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl">
          World class lighting technology since 1978.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          Founded in California as Durimex, Inc. and operating as Delta Tech Industries since
          2000, Delta Lights engineers and manufactures over 500 models of headlights, LED light
          bars, auxiliary, industrial, and military lighting systems.
        </p>
      </div>

      {/* Hero visual */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-surface-subtle">
        <img
          src={BRAND.heroSlides[1].image}
          alt="Delta Lights heritage"
          className="aspect-[16/9] max-h-[420px] w-full object-cover"
        />
      </div>

      {/* Timeline */}
      <section className="mt-12 sm:mt-16">
        <h2 className="text-xl font-semibold sm:text-2xl">Milestones</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BRAND.heritage.map((item) => (
            <div
              key={item.year}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <span className="text-2xl font-bold text-foreground">{item.year}</span>
              <h3 className="mt-2 text-sm font-semibold text-foreground">{item.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pillars */}
      <section className="mt-12 grid gap-5 border-t border-border pt-12 sm:grid-cols-2 lg:grid-cols-4">
        {BRAND.pillars.map((pillar, idx) => {
          const Icon = ICONS[idx % ICONS.length]
          return (
            <div key={pillar.title} className="flex flex-col gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-subtle text-foreground">
                <Icon className="h-4 w-4" />
              </span>
              <h3 className="text-sm font-semibold">{pillar.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">{pillar.detail}</p>
            </div>
          )
        })}
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link to="/shop">
          <Button size="lg">
            Explore Catalog
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
        <Link to="/contact">
          <Button variant="outline" size="lg">
            Contact HQ
          </Button>
        </Link>
      </div>
    </div>
  )
}
