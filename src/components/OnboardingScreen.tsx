import * as React from 'react'
import { ArrowRight } from 'lucide-react'
import { BRAND } from '@/data/brand'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface OnboardingSlide {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  image: string
}

const SLIDES: OnboardingSlide[] = [
  {
    id: 'slide-1',
    eyebrow: 'Horizon LED Series',
    title: 'Precision LED Lighting',
    subtitle: 'Switchback halos, light bars & headlights engineered in California.',
    image:
      'https://www.deltalights.com/product_images/deltalights/homepage_rotator-file-40-v1.jpg',
  },
  {
    id: 'slide-2',
    eyebrow: 'Vehicle Specific',
    title: 'Built for Every Rig',
    subtitle: 'Direct-fit kits for Jeep, trucks, classics & off-road builds.',
    image:
      'https://www.deltalights.com/product_images/deltalights/img1673-secondary-674-v2.webp',
  },
  {
    id: 'slide-3',
    eyebrow: 'Since 1978',
    title: 'Proven on Every Road',
    subtitle: 'Trusted across trail, industrial, agricultural & tactical fleets.',
    image:
      'https://www.deltalights.com/product_images/deltalights/Overhauling Set.jpg',
  },
]

interface OnboardingScreenProps {
  onComplete: () => void
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [index, setIndex] = React.useState(0)
  const touchStartX = React.useRef<number | null>(null)

  const slide = SLIDES[index]
  const isLast = index === SLIDES.length - 1

  const next = () => {
    if (isLast) onComplete()
    else setIndex((prev) => prev + 1)
  }

  const prev = () => {
    setIndex((prevIdx) => Math.max(0, prevIdx - 1))
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current
    if (delta < -48) next()
    if (delta > 48) prev()
    touchStartX.current = null
  }

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-background px-5 pb-8 pt-5 text-foreground sm:px-6"
    >
      {/* Top Bar: Logo + Skip */}
      <div className="flex items-center justify-between">
        <img
          src={BRAND.logo}
          alt={BRAND.name}
          className="h-6 w-auto object-contain brightness-0"
        />
        <button
          type="button"
          onClick={onComplete}
          className="cursor-pointer rounded-full bg-secondary px-4 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Skip
        </button>
      </div>

      {/* Centered Card + Copy */}
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center py-4">
        <div className="w-full overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
          <div className="aspect-[1/1] w-full max-h-[380px] overflow-hidden bg-surface-subtle">
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.title}
              className="h-full w-full object-cover transition-opacity duration-300"
            />
          </div>
        </div>

        <div className="mt-7 px-2 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
            {slide.eyebrow}
          </p>
          <h1 className="mt-2 text-2xl font-bold leading-tight text-foreground sm:text-3xl">
            {slide.title}
          </h1>
          <p className="mx-auto mt-2.5 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {slide.subtitle}
          </p>
        </div>
      </div>

      {/* Bottom Step Dots + CTA */}
      <div className="mx-auto flex w-full max-w-sm items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={cn(
                'h-1.5 cursor-pointer rounded-full transition-all duration-200',
                idx === index ? 'w-7 bg-primary' : 'w-2 bg-border hover:bg-outline',
              )}
            />
          ))}
        </div>

        <Button variant="accent" size="lg" onClick={next}>
          {isLast ? 'Get Started' : 'Next'}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
