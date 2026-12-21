import * as React from 'react'
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '@/context/CartContext'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/lib/utils'

export function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, updateQuantity, removeItem, clearCart } =
    useCart()
  const navigate = useNavigate()
  const [step, setStep] = React.useState<'bag' | 'confirmed'>('bag')
  const [orderId, setOrderId] = React.useState('')

  React.useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => setStep('bag'), 200)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleCheckout = () => {
    setOrderId(`DL-${Math.floor(100000 + Math.random() * 900000)}`)
    clearCart()
    setStep('confirmed')
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-inverted/40 backdrop-blur-xs"
        onClick={closeCart}
      />
      <aside
        aria-label="Shopping bag"
        className="relative flex h-full w-full max-w-md flex-col bg-background shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            <h2 className="text-base font-semibold">
              {step === 'confirmed' ? 'Order Confirmed' : 'Your Bag'}
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close bag"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full hover:bg-secondary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {step === 'confirmed' ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary">
              <CheckCircle2 className="h-7 w-7 text-success" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">Simulated Order Placed</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Reference <span className="font-semibold text-foreground">{orderId}</span>. No payment was processed in this prototype.
            </p>
            <Button
              className="mt-6 w-full"
              onClick={() => {
                closeCart()
                navigate('/shop')
              }}
            >
              Continue Shopping
            </Button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-muted-foreground">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-base font-semibold">Your bag is empty</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Explore headlights, light bars & tactical kits.
            </p>
            <Button
              className="mt-5"
              onClick={() => {
                closeCart()
                navigate('/shop')
              }}
            >
              Browse Catalog
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 divide-y divide-border overflow-y-auto px-5">
              {items.map((item, idx) => (
                <div key={`${item.product.id}-${idx}`} className="flex gap-4 py-4">
                  <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg border border-border bg-card p-1">
                    <img
                      src={item.product.image}
                      alt={item.product.shortName}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {item.product.shortName}
                        </p>
                        <p className="mt-0.5 text-[11px] text-muted-foreground">
                          {Object.values(item.selectedOptions).join(' · ')}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(idx)}
                        aria-label="Remove item"
                        className="cursor-pointer p-1 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 rounded-full border border-border px-2 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(idx, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="cursor-pointer p-1 text-foreground"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-4 text-center text-xs font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(idx, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="cursor-pointer p-1 text-foreground"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold">
                        {formatCurrency(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border bg-surface-subtle p-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-base font-semibold text-foreground">
                  {formatCurrency(subtotal)}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-muted-foreground">
                Free shipping from selected dealers · Prototype checkout
              </p>
              <Button size="lg" className="mt-4 w-full" onClick={handleCheckout}>
                Request Order Quote
              </Button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
