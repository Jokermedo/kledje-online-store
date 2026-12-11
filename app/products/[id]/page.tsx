import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductDetail } from '@/components/storefront/product-detail'
import { StoreShell } from '@/components/storefront/store-shell'
import { getActiveProductById } from '@/lib/queries'

export const dynamic = 'force-dynamic'

type ProductPageProps = {
  params: Promise<{ id: string }>
}

async function loadProduct(params: ProductPageProps['params']) {
  const { id } = await params
  const productId = Number(id)
  if (!Number.isSafeInteger(productId) || productId <= 0) notFound()

  const product = await getActiveProductById(productId)
  if (!product) notFound()

  return product
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await loadProduct(params)
  return {
    title: `${product.name} | كليدج`,
    description: product.description,
  }
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await loadProduct(params)

  return (
    <StoreShell>
      <ProductDetail product={product} />
    </StoreShell>
  )
}
