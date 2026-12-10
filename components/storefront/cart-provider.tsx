'use client'

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { MAX_UNITS_PER_PRODUCT } from '@/lib/validation'

export type StorefrontProduct = {
  id: number
  name: string
  description: string
  category: string
  priceCents: number
  stock: number
  imageUrl: string | null
}

export type CartLine = {
  product: StorefrontProduct
  quantity: number
}

type CartContextValue = {
  lines: CartLine[]
  itemCount: number
  subtotalCents: number
  isOpen: boolean
  openCart: () => void
  closeCart: () => void
  addProduct: (product: StorefrontProduct) => void
  setQuantity: (productId: number, quantity: number) => void
  removeProduct: (productId: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [isOpen, setIsOpen] = useState(false)

  const value = useMemo<CartContextValue>(() => {
    const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0)
    const subtotalCents = lines.reduce(
      (sum, line) => sum + line.product.priceCents * line.quantity,
      0,
    )

    return {
      lines,
      itemCount,
      subtotalCents,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addProduct: (product) =>
        setLines((current) => {
          const existing = current.find((line) => line.product.id === product.id)
          if ((existing?.quantity ?? 0) >= product.stock) return current
          if (!existing) return [...current, { product, quantity: 1 }]
          return current.map((line) =>
            line.product.id === product.id
              ? { ...line, quantity: line.quantity + 1 }
              : line,
          )
        }),
      setQuantity: (productId, quantity) =>
        setLines((current) =>
          current.flatMap((line) => {
            if (line.product.id !== productId) return [line]
            const nextQuantity = Math.min(
              Math.max(quantity, 0),
              line.product.stock,
              MAX_UNITS_PER_PRODUCT,
            )
            return nextQuantity === 0 ? [] : [{ ...line, quantity: nextQuantity }]
          }),
        ),
      removeProduct: (productId) =>
        setLines((current) => current.filter((line) => line.product.id !== productId)),
      clearCart: () => setLines([]),
    }
  }, [lines, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
