import * as React from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react'
import { PRODUCTS } from '@/data/catalog'
import { useCart } from '@/context/CartContext'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ProductCard } from '@/components/ProductCard'
import { cn, formatCurrency } from '@/lib/utils'

export function ProductDetailPage() {
  const { slug } = useParams()
  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0]
  const { addItem } = useCart()

  const [activeImage, setActiveImage] = React.useState(0)
  const [quantity, setQuantity] = React.useState(1)
  const [selectedOptions, setSelectedOptions] = React.useState<Record<string, string>>({})

  React.useEffect(() => {
    setActiveImage(0)
    setQuantity(1)
    const defaults: Record<string, string> = {}
    for (const opt of product.options) {
      if (opt.values[0]) defaults[opt.label] = opt.values[0]
    }
    setSelectedOptions(defaults)
  }, [product])

  const related = React.useMemo(
    () =>
      PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category)
        .concat(PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category))
        .slice(0, 6),
    [product],
  )

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-10">
      <Link
        to="/shop"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to catalog
      </Link>

      <div className="mt-5 grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Image gallery */}
        <div className="space-y-3">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-card p-2">
            <img
              src={product.gallery[activeImage] ?? product.image}
              alt={product.name}
              className="h-full w-full object-contain"
            />
            {product.badge && (
              <Badge variant="accent" className="absolute left-4 top-4">
                {product.badge}
              </Badge>
            )}
          </div>

          {product.gallery.length > 1 && (
            <div className="flex gap-3">
              {product.gallery.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={cn(
                    'h-16 w-20 cursor-pointer overflow-hidden rounded-xl border bg-card p-1 transition-colors',
                    idx === activeImage ? 'border-primary' : 'border-border opacity-70 hover:opacity-100',
                  )}
                >
                  <img src={img} alt="" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info & Purchase */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{product.categoryLabel}</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold leading-tight sm:text-3xl">
            {product.name}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <span className="text-2xl font-semibold text-foreground">
              {formatCurrency(product.price)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-foreground">
              <Star className="h-3.5 w-3.5 fill-accent text-accent" />
              {product.rating.toFixed(1)} ({product.reviewCount})
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {product.summary}
          </p>

          {/* Options */}
          {product.options.length > 0 && (
            <div className="mt-6 space-y-5 border-t border-border pt-6">
              {product.options.map((opt) => (
                <div key={opt.label}>
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {opt.label}
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {opt.values.map((val) => {
                      const active = selectedOptions[opt.label] === val
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() =>
                            setSelectedOptions((prev) => ({ ...prev, [opt.label]: val }))
                          }
                          className={cn(
                            'cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-colors',
                            active
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border bg-card text-foreground hover:bg-secondary',
                          )}
                        >
                          {val}
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quantity & Add to bag */}
          <div className="mt-7 flex items-center gap-3">
            <div className="inline-flex h-12 items-center gap-3 rounded-full border border-border px-3">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="cursor-pointer p-1 text-foreground"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="min-w-5 text-center text-sm font-medium">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="cursor-pointer p-1 text-foreground"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <Button
              size="lg"
              className="flex-1"
              onClick={() => addItem(product, selectedOptions, quantity)}
            >
              Add to Bag · {formatCurrency(product.price * quantity)}
            </Button>
          </div>

          <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-foreground" />
              Free dealer shipping eligible
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-foreground" />
              Made in USA · 5-Year Warranty
            </span>
          </div>

          {/* Highlights */}
          <div className="mt-8 border-t border-border pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Key Highlights
            </h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {product.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Fitment pills */}
          <div className="mt-6 border-t border-border pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Compatible Fitment
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.fitment.map((fit) => (
                <Badge key={fit} variant="secondary">
                  {fit}
                </Badge>
              ))}
            </div>
          </div>

          {/* Technical Specs */}
          <div className="mt-6 border-t border-border pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Specifications
            </h2>
            <dl className="mt-3 divide-y divide-border rounded-xl border border-border bg-card">
              {Object.entries(product.specs).map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-right font-medium text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-12 border-t border-border pt-8 sm:mt-16 sm:pt-10">
        <h2 className="mb-4 text-xl font-semibold">You May Also Like</h2>
        <div className="no-scrollbar flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible">
          {related.map((p) => (
            <div key={p.id} className="w-[62%] shrink-0 snap-start sm:w-52 lg:w-auto">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
