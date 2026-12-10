'use client'

import { useState } from 'react'
import { ProductForm } from './product-form'
import { ProductRow } from './product-row'
import type { Product } from '@/lib/db/schema'
import { primaryButtonClassName, secondaryButtonClassName } from '@/lib/ui-classes'

type ProductEditor = 'new' | Product | null

export function ProductManager({ products }: { products: Product[] }) {
  const [editor, setEditor] = useState<ProductEditor>(null)

  return (
    <section aria-labelledby="products-manager-heading" className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <h2 id="products-manager-heading" className="text-xl font-bold">
          منتجات البراند
        </h2>
        {editor === null && (
          <button
            type="button"
            onClick={() => setEditor('new')}
            className={primaryButtonClassName}
          >
            منتج جديد
          </button>
        )}
      </div>

      {editor !== null && (
        <div className="rounded-2xl border border-border bg-card p-4 md:p-6">
          <ProductForm
            key={editor === 'new' ? 'new' : editor.id}
            product={editor === 'new' ? null : editor}
            onDone={() => setEditor(null)}
          />
          <button
            type="button"
            onClick={() => setEditor(null)}
            className={`${secondaryButtonClassName} mt-4 w-full`}
          >
            إلغاء
          </button>
        </div>
      )}

      {products.length === 0 ? (
        <p className="text-muted-foreground">لسه مفيش منتجات. ابدئي بإضافة أول منتج.</p>
      ) : (
        <ul className="flex flex-col gap-3">
          {products.map((product) => (
            <li key={product.id}>
              <ProductRow product={product} onEdit={() => setEditor(product)} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
