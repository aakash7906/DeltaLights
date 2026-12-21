import * as React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, X } from 'lucide-react'
import { GALLERY_PROJECTS } from '@/data/catalog'
import type { GalleryProject } from '@/types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const CATEGORIES = ['All', 'Off-Road', 'Performance', 'Desert Chase', 'Military', 'Custom']

export function GalleryPage() {
  const [filter, setFilter] = React.useState('All')
  const [selected, setSelected] = React.useState<GalleryProject | null>(null)

  const filtered = React.useMemo(
    () =>
      filter === 'All'
        ? GALLERY_PROJECTS
        : GALLERY_PROJECTS.filter((p) => p.category === filter),
    [filter],
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Build Gallery</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Featured customer vehicles running Delta Lights
        </p>
      </div>

      <div className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={cn(
              'shrink-0 cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors',
              filter === cat
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:bg-secondary',
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setSelected(project)}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-border bg-card text-left transition-all hover:border-outline"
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
              <div className="flex items-center justify-between gap-2">
                <Badge variant="secondary">{project.category}</Badge>
                <span className="text-[11px] text-muted-foreground">{project.vehicle}</span>
              </div>
              <h2 className="mt-2.5 text-base font-semibold text-foreground">
                {project.title}
              </h2>
              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                {project.summary}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-inverted/60 backdrop-blur-xs"
            onClick={() => setSelected(null)}
          />
          <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-border bg-background shadow-2xl">
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close build details"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm hover:bg-secondary"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-[16/10] w-full bg-surface-subtle">
              <img
                src={selected.image}
                alt={selected.title}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-5 sm:p-6">
              <Badge variant="accent">{selected.category}</Badge>
              <h3 className="mt-2 text-xl font-bold">{selected.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{selected.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {selected.lightsUsed.map((light) => (
                  <Badge key={light} variant="outline">
                    {light}
                  </Badge>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link to="/shop" onClick={() => setSelected(null)}>
                  <Button>
                    Shop Similar Kits
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/consultation" onClick={() => setSelected(null)}>
                  <Button variant="outline">Plan Your Build</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
