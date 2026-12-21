import * as React from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowUpDown, ChevronDown, Search, X } from 'lucide-react'
import { CATEGORIES, PRODUCTS } from '@/data/catalog'
import type { ProductCategorySlug } from '@/types'
import { ProductCard } from '@/components/ProductCard'
import { Input } from '@/components/ui/primitives'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

type SortKey = 'featured' | 'price-asc' | 'price-desc'

const SORT_LABELS: Record<SortKey, string> = {
  featured: 'Featured',
  'price-asc': 'Low–High',
  'price-desc': 'High–Low',
}

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCat = (searchParams.get('category') as ProductCategorySlug | 'all') || 'all'
  const [category, setCategory] = React.useState<ProductCategorySlug | 'all'>(initialCat)
  const [query, setQuery] = React.useState('')
  const [sort, setSort] = React.useState<SortKey>('featured')

  React.useEffect(() => {
    const param = searchParams.get('category') as ProductCategorySlug | null
    setCategory(param || 'all')
  }, [searchParams])

  const handleCategory = (next: ProductCategorySlug | 'all') => {
    setCategory(next)
    if (next === 'all') setSearchParams({})
    else setSearchParams({ category: next })
  }

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false
      if (!q) return true
      return (
        p.name.toLowerCase().includes(q) ||
        p.partNumber.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.fitment.some((f) => f.toLowerCase().includes(q))
      )
    })
    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    return list
  }, [category, query, sort])

  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-5 sm:px-6 sm:py-10">
      {/* Compact Header Row */}
      <div className="flex items-baseline justify-between gap-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Lighting Catalog
        </h1>
        <span className="shrink-0 rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
          {filtered.length} item{filtered.length === 1 ? '' : 's'}
        </span>
      </div>

      {/* Inline Search + Custom Sort */}
      <div className="mt-4 flex items-center gap-2.5">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search lights, part #..."
            className="h-10 rounded-full bg-surface-subtle pl-9 pr-8 text-[13px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              aria-label="Sort products"
              className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-input bg-card px-3 text-xs font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowUpDown className="h-3.5 w-3.5 text-muted-foreground" />
              <span>{SORT_LABELS[sort]}</span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuRadioGroup
              value={sort}
              onValueChange={(value) => setSort(value as SortKey)}
            >
              <DropdownMenuRadioItem value="featured">Featured</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="price-asc">Price: Low–High</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="price-desc">Price: High–Low</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Category Pills */}
      <div className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <button
          type="button"
          onClick={() => handleCategory('all')}
          className={cn(
            'shrink-0 cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors',
            category === 'all'
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-border bg-card text-foreground hover:bg-secondary',
          )}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => handleCategory(cat.slug)}
            className={cn(
              'shrink-0 cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium transition-colors',
              category === cat.slug
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-card text-foreground hover:bg-secondary',
            )}
          >
            {cat.shortLabel}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="mt-14 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-16 text-center">
          <p className="text-base font-semibold">No matching products</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try clearing your search or choosing another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              handleCategory('all')
            }}
            className="mt-4 cursor-pointer rounded-full bg-primary px-5 py-2 text-xs font-medium text-primary-foreground"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-x-3.5 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
