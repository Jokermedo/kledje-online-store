'use client'

import { useMemo, useState } from 'react'
import { ProductCard } from './product-card'
import type { StorefrontProduct } from './cart-provider'
import { secondaryButtonClassName } from '@/lib/ui-classes'

const ALL_CATEGORIES = 'all'

export function ProductGrid({ products }: { products: StorefrontProduct[] }) {
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORIES)
  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))],
    [products],
  )
  const visibleProducts =
    activeCategory === ALL_CATEGORIES
      ? products
      : products.filter((product) => product.category === activeCategory)

  if (products.length === 0) {
    return (
      <section aria-labelledby="products-heading" className="flex flex-col gap-2">
        <h2 id="products-heading" className="text-2xl font-bold">المنتجات</h2>
        <p className="text-muted-foreground">المنتجات هتظهر هنا قريب.</p>
      </section>
    )
  }

  return (
    <section aria-labelledby="products-heading" className="flex flex-col gap-5">
      <h2 id="products-heading" className="text-2xl font-bold">المنتجات</h2>

      <div
        role="group"
        aria-label="تصفية حسب الفئة"
        className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
      >
        {[ALL_CATEGORIES, ...categories].map((category) => {
          const isActive = category === activeCategory
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category)}
              className={
                isActive
                  ? 'min-h-11 shrink-0 rounded-full bg-accent px-4 text-sm font-bold text-accent-foreground'
                  : `${secondaryButtonClassName} shrink-0 rounded-full text-sm`
              }
            >
              {category === ALL_CATEGORIES ? 'الكل' : category}
            </button>
          )
        })}
      </div>

      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {visibleProducts.map((product, index) => (
          <li
            key={product.id}
            className="animate-fade-up"
            style={{ animationDelay: `${Math.min(index, 7) * 70}ms` }}
          >
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  )
}
