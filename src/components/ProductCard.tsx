import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import type { Product } from '@/types'
import { useCart } from '@/context/CartContext'
import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  showBadge?: boolean
}

export function ProductCard({ product, showBadge = true }: ProductCardProps) {
  const { addItem } = useCart()

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border bg-card">
        <Link to={`/product/${product.slug}`} className="block h-full w-full p-1">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {showBadge && product.badge && (
          <Badge
            variant={product.badge === 'New' || product.badge === 'Bestseller' ? 'accent' : 'default'}
            className="absolute left-2.5 top-2.5 text-[10px]"
          >
            {product.badge}
          </Badge>
        )}

        <button
          type="button"
          onClick={() => addItem(product)}
          aria-label={`Add ${product.shortName} to bag`}
          className="absolute bottom-2.5 right-2.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-all duration-150 hover:bg-primary hover:text-primary-foreground active:scale-95"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <Link
        to={`/product/${product.slug}`}
        className="mt-2.5 flex flex-col gap-0.5 px-0.5"
      >
        <span className="text-[11px] font-medium text-muted-foreground">
          {product.categoryLabel}
        </span>
        <h3 className="line-clamp-1 text-sm font-medium text-foreground transition-colors group-hover:text-muted-foreground">
          {product.shortName}
        </h3>
        <span className="text-sm font-semibold text-foreground">
          {formatCurrency(product.price)}
        </span>
      </Link>
    </article>
  )
}
