'use client'

import { useRouter } from 'next/navigation'
import { useState, useTransition } from 'react'
import { setProductActiveAction } from '@/app/actions/products'
import type { Product } from '@/lib/db/schema'
import { formatPrice } from '@/lib/format'
import { errorClassName, secondaryButtonClassName } from '@/lib/ui-classes'

export function ProductRow({
  product,
  onEdit,
}: {
  product: Product
  onEdit: () => void
}) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [error, setError] = useState<string | null>(null)

  function handleToggleActive() {
    setError(null)
    startTransition(async () => {
      const result = await setProductActiveAction(product.id, !product.isActive)
      if (!result.ok) {
        setError(result.error)
        return
      }
      router.refresh()
    })
  }

  return (
    <article className="flex gap-4 rounded-2xl border border-border bg-card p-3">
      <div className="size-20 shrink-0 overflow-hidden rounded-xl bg-muted">
        {product.imageUrl && (
          <img src={product.imageUrl} alt="" className="size-full object-cover" />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="truncate font-bold">{product.name}</h3>
          <span
            className={
              product.isActive
                ? 'rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-accent-foreground'
                : 'rounded-full bg-muted px-2 py-0.5 text-xs font-bold text-muted-foreground'
            }
          >
            {product.isActive ? 'ظاهر في المتجر' : 'مخفي'}
          </span>
        </div>
        <p className="text-sm text-muted-foreground tabular-nums">
          {product.category} · {formatPrice(product.priceCents)} · المخزون {product.stock}
        </p>

        <div className="mt-auto flex flex-wrap gap-2">
          <button type="button" onClick={onEdit} className={`${secondaryButtonClassName} text-sm`}>
            تعديل
          </button>
          <button
            type="button"
            onClick={handleToggleActive}
            disabled={isPending}
            className={`${secondaryButtonClassName} text-sm`}
          >
            {product.isActive ? 'إخفاء' : 'إظهار'}
          </button>
        </div>

        {error && (
          <p role="alert" className={errorClassName}>
            {error}
          </p>
        )}
      </div>
    </article>
  )
}
