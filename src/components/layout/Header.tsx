import { Link, NavLink } from 'react-router-dom'
import { Search, ShoppingBag } from 'lucide-react'
import { BRAND } from '@/data/brand'
import { useCart } from '@/context/CartContext'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { to: '/shop', label: 'Shop' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
  { to: '/consultation', label: 'Fitment' },
  { to: '/operations', label: 'AI Ops' },
  { to: '/contact', label: 'Contact' },
]

export function Header() {
  const { totalCount, openCart } = useCart()

  return (
    <header className="fixed inset-x-0 top-0 z-40 isolate transform-gpu border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <img
            src={BRAND.logo}
            alt={BRAND.name}
            className="h-7 w-auto object-contain brightness-0 sm:h-8"
          />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium transition-colors',
                  isActive
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <Link
            to="/shop"
            aria-label="Search products"
            className="flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary"
          >
            <Search className="h-[18px] w-[18px]" />
          </Link>
          <button
            type="button"
            onClick={openCart}
            aria-label="Open shopping bag"
            className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            {totalCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
                {totalCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
