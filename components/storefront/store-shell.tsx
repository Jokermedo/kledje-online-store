import type { ReactNode } from 'react'
import { CartProvider } from './cart-provider'
import { CartSheet } from './cart-sheet'
import { StoreFooter } from './store-footer'
import { StoreHeader } from './store-header'

export function StoreShell({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <StoreHeader />
      <main className="flex flex-col gap-12 pb-16">{children}</main>
      <StoreFooter />
      <CartSheet />
    </CartProvider>
  )
}
