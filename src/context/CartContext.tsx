import * as React from 'react'
import type { CartItem, Product } from '@/types'

interface CartContextValue {
  items: CartItem[]
  isOpen: boolean
  totalCount: number
  subtotal: number
  openCart: () => void
  closeCart: () => void
  addItem: (
    product: Product,
    selectedOptions?: Record<string, string>,
    quantity?: number,
  ) => void
  updateQuantity: (index: number, quantity: number) => void
  removeItem: (index: number) => void
  clearCart: () => void
}

const CartContext = React.createContext<CartContextValue | null>(null)

function getDefaultOptions(product: Product): Record<string, string> {
  const defaults: Record<string, string> = {}
  for (const opt of product.options) {
    if (opt.values.length > 0) defaults[opt.label] = opt.values[0]
  }
  return defaults
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = React.useState<CartItem[]>([])
  const [isOpen, setIsOpen] = React.useState(false)

  const addItem = React.useCallback(
    (
      product: Product,
      selectedOptions?: Record<string, string>,
      quantity = 1,
    ) => {
      const resolved = selectedOptions ?? getDefaultOptions(product)
      const key = JSON.stringify(resolved)
      setItems((prev) => {
        const idx = prev.findIndex(
          (i) => i.product.id === product.id && JSON.stringify(i.selectedOptions) === key,
        )
        if (idx >= 0) {
          const next = [...prev]
          next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity }
          return next
        }
        return [...prev, { product, quantity, selectedOptions: resolved }]
      })
      setIsOpen(true)
    },
    [],
  )

  const updateQuantity = React.useCallback((index: number, quantity: number) => {
    setItems((prev) => {
      if (quantity <= 0) return prev.filter((_, i) => i !== index)
      const next = [...prev]
      next[index] = { ...next[index], quantity }
      return next
    })
  }, [])

  const removeItem = React.useCallback((index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index))
  }, [])

  const clearCart = React.useCallback(() => setItems([]), [])

  const totalCount = React.useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  )
  const subtotal = React.useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items],
  )

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        totalCount,
        subtotal,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart(): CartContextValue {
  const ctx = React.useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
