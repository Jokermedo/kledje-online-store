import { Hero } from '@/components/storefront/hero'
import { ProductGrid } from '@/components/storefront/product-grid'
import { StoreShell } from '@/components/storefront/store-shell'
import { getActiveProducts } from '@/lib/queries'

export const dynamic = 'force-dynamic'

export default async function StorePage() {
  const products = await getActiveProducts()

  return (
    <StoreShell>
      <Hero />
      <div id="products" className="scroll-mt-20 px-4">
        <ProductGrid products={products} />
      </div>
    </StoreShell>
  )
}
