import * as React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Award, Flag, ShieldCheck, Wrench } from 'lucide-react'
import { BRAND } from '@/data/brand'
import { CATEGORIES, GALLERY_PROJECTS, PRODUCTS } from '@/data/catalog'
import { ProductCard } from '@/components/ProductCard'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const PILLAR_ICONS = [Flag, Wrench, ShieldCheck, Award]

export function HomePage() {
  const [activeSlide, setActiveSlide] = React.useState(0)
  const featuredProducts = React.useMemo(
    () => PRODUCTS.filter((p) => p.featured).slice(0, 8),
    [],
  )

  React.useEffect(() => {
    const id = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % BRAND.heroSlides.length)
    }, 6000)
    return () => clearInterval(id)
  }, [])

  const slide = BRAND.heroSlides[activeSlide]

  return (
    <div className="flex flex-col">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-inverted">
        <div className="relative aspect-[4/5] max-h-[620px] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
          <Link to={slide.ctaTo} className="block h-full w-full">
            <picture>
              <source media="(max-width: 639px)" srcSet={slide.mobileImage} />
              <img
                key={slide.id}
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover transition-opacity duration-500"
              />
            </picture>
          </Link>

          <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-2 sm:bottom-6">
            {BRAND.heroSlides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={cn(
                  'h-1.5 cursor-pointer rounded-full transition-all',
                  idx === activeSlide
                    ? 'w-7 bg-accent'
                    : 'w-2 bg-hero-foreground/55 hover:bg-hero-foreground/85',
                )}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Strip */}
      <section className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 sm:py-10">
        <div className="mb-3.5 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-semibold sm:text-2xl">Shop by Category</h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-muted-foreground sm:text-sm"
          >
            View all
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-6">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/shop?category=${cat.slug}`}
              className="group flex w-28 shrink-0 flex-col items-center gap-2.5 sm:w-auto"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 group-hover:border-outline">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <span className="text-center text-xs font-medium text-foreground">
                {cat.shortLabel}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-semibold sm:text-2xl">Featured Systems</h2>
           
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-muted-foreground sm:text-sm"
          >
            Shop all
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-3.5 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} showBadge={false} />
          ))}
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
        <div className="rounded-3xl border border-border bg-surface-subtle p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between px-1">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                Why Delta Lights
              </p>
              <h2 className="mt-0.5 text-lg font-semibold text-foreground sm:text-xl">
                Built to outlast every mile
              </h2>
            </div>
            <span className="rounded-full bg-inverted px-2.5 py-1 text-[10px] font-semibold tracking-wide text-inverted-foreground">
              EST. 1978
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {BRAND.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length]
              return (
                <div
                  key={pillar.title}
                  className="flex flex-col gap-2.5 rounded-2xl border border-border bg-card p-3.5 shadow-xs transition-colors hover:border-outline sm:p-4"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold leading-snug text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Build Gallery Strip */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-semibold sm:text-2xl">Featured Builds</h2>
           
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:text-muted-foreground sm:text-sm"
          >
            All builds
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-3">
          {GALLERY_PROJECTS.slice(0, 3).map((project) => (
            <Link
              key={project.id}
              to="/gallery"
              className="group relative w-[78vw] shrink-0 overflow-hidden rounded-2xl border border-border bg-card sm:w-auto"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-surface-subtle">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <span className="text-[11px] font-medium text-muted-foreground">
                  {project.category}
                </span>
                <h3 className="mt-0.5 text-sm font-semibold text-foreground">
                  {project.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Fitment CTA Banner */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-14 sm:px-6 sm:pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-inverted px-6 py-10 text-inverted-foreground sm:flex-row sm:items-center sm:px-10 sm:py-12">
          <div className="max-w-lg">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              Expert Guidance
            </p>
            <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">
              Not sure which kit fits your vehicle?
            </h2>
            <p className="mt-2 text-sm text-inverted-foreground/75">
              Schedule a quick lighting consultation with our Chino, CA specialists.
            </p>
          </div>
          <Link to="/consultation">
            <Button variant="accent" size="lg">
              Book Consultation
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
