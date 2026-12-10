import Link from 'next/link'
import { CartSheet } from '@/components/storefront/cart-sheet'
import { CartProvider } from '@/components/storefront/cart-provider'
import { Hero } from '@/components/storefront/hero'
import { ProductGrid } from '@/components/storefront/product-grid'
import { StoreHeader } from '@/components/storefront/store-header'
import { getActiveProducts } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export default async function StorePage() {
  const products = await getActiveProducts()

  return (
    <CartProvider>
      <StoreHeader />
      <main className="flex flex-col gap-12 pb-16">
        <Hero />
        <div className="scroll-mt-20 px-4">
          <ProductGrid products={products} />
        </div>
      </main>
      <footer className="flex items-center justify-between gap-4 border-t border-border px-4 py-6 text-sm text-muted-foreground">
        <p>كليدج {new Date().getFullYear()}</p>
        <Link
          href="/admin"
          className="inline-flex min-h-11 items-center rounded-lg px-2 font-semibold text-foreground underline-offset-4 hover:underline"
        >
          لوحة التحكم
        </Link>
      </footer>
      <CartSheet />
    </CartProvider>
  )
}
