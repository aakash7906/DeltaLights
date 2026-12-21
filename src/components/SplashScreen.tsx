import { useEffect } from 'react'
import { BRAND } from '@/data/brand'

interface SplashScreenProps {
  onFinish: () => void
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2200)
    return () => clearTimeout(timer)
  }, [onFinish])

  return (
    <div
      onClick={onFinish}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onFinish()
      }}
      aria-label="Skip splash screen"
      className="fixed inset-0 z-50 flex cursor-pointer flex-col justify-between overflow-hidden bg-inverted"
    >
      {/* Full-screen background photo from deltalights.com */}
      <picture className="absolute inset-0 h-full w-full">
        <source
          media="(max-width: 639px)"
          srcSet="https://www.deltalights.com/product_images/deltalights/homepage_rotator-mobile_file-21-v1.jpg"
        />
        <img
          src="https://www.deltalights.com/product_images/deltalights/homepage_rotator-file-21-v1.jpg"
          alt="Delta Lights"
          className="h-full w-full object-cover"
        />
      </picture>

      {/* Lightened scrim so background photo & halos pop clearly */}
      <div className="absolute inset-0 bg-gradient-to-b from-hero-overlay/35 via-hero-overlay/20 to-hero-overlay/55" />

      {/* Center Brand Identity */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
        <img
          src={BRAND.logo}
          alt={BRAND.name}
          className="h-12 w-auto object-contain sm:h-14"
        />
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-accent">
          {BRAND.origin} · Since {BRAND.since}
        </p>
      </div>

      {/* Bottom Progress Bar */}
      <div className="relative z-10 px-10 pb-12 text-center">
        <div className="mx-auto h-1 w-full max-w-[200px] overflow-hidden rounded-full bg-hero-foreground/25">
          <div className="animate-splash-progress h-full w-full rounded-full bg-accent" />
        </div>
        <p className="mt-3 text-[11px] font-medium tracking-wide text-hero-foreground/75">
          {BRAND.tagline}
        </p>
      </div>
    </div>
  )
}
