'use client'

import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { createProductAction, updateProductAction } from '@/app/actions/products'
import type { Product } from '@/lib/db/schema'
import {
  errorClassName,
  fieldClassName,
  labelClassName,
  primaryButtonClassName,
} from '@/lib/ui-classes'

type ProductFormProps = {
  product: Product | null
  onDone: () => void
}

async function uploadProductImage(file: File): Promise<string> {
  const body = new FormData()
  body.append('file', file)
  const response = await fetch('/api/admin/upload', { method: 'POST', body })
  const payload = (await response.json().catch(() => null)) as
    | { url?: string }
    | null
  if (!response.ok || !payload?.url) throw new Error('UPLOAD_FAILED')
  return payload.url
}

export function ProductForm({ product, onDone }: ProductFormProps) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setError(null)
    setIsSaving(true)

    try {
      const imageFile = data.get('image')
      const imageUrl =
        imageFile instanceof File && imageFile.size > 0
          ? await uploadProductImage(imageFile)
          : (product?.imageUrl ?? null)

      if (!imageUrl) {
        setError('أضيفي صورة للمنتج')
        return
      }

      const input = {
        name: String(data.get('name') ?? ''),
        description: String(data.get('description') ?? ''),
        category: String(data.get('category') ?? ''),
        price: Number(data.get('price')),
        stock: Number(data.get('stock')),
        imageUrl,
        isActive: data.get('isActive') === 'on',
      }

      const result = product
        ? await updateProductAction(product.id, input)
        : await createProductAction(input)

      if (!result.ok) {
        setError(result.error)
        return
      }
      onDone()
      router.refresh()
    } catch {
      setError('تعذر حفظ المنتج، تأكدي من الصورة (JPEG أو PNG أو WebP حتى 4 ميجا) وحاولي مرة أخرى')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <h3 className="text-lg font-bold">{product ? 'تعديل المنتج' : 'منتج جديد'}</h3>

      <div className="flex flex-col gap-2">
        <label htmlFor="product-name" className={labelClassName}>
          اسم المنتج
        </label>
        <input
          id="product-name"
          name="name"
          required
          minLength={2}
          defaultValue={product?.name ?? ''}
          className={fieldClassName}
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="product-category" className={labelClassName}>
            الفئة
          </label>
          <input
            id="product-category"
            name="category"
            required
            placeholder="مثال: عناية بالبشرة"
            defaultValue={product?.category ?? ''}
            className={fieldClassName}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="product-price" className={labelClassName}>
            السعر (جنيه)
          </label>
          <input
            id="product-price"
            name="price"
            type="number"
            inputMode="decimal"
            min={0.01}
            step="0.01"
            required
            defaultValue={product ? product.priceCents / 100 : ''}
            className={fieldClassName}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="product-stock" className={labelClassName}>
          الكمية المتاحة
        </label>
        <input
          id="product-stock"
          name="stock"
          type="number"
          inputMode="numeric"
          min={0}
          step={1}
          required
          defaultValue={product?.stock ?? 0}
          className={fieldClassName}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="product-description" className={labelClassName}>
          الوصف
        </label>
        <textarea
          id="product-description"
          name="description"
          rows={4}
          defaultValue={product?.description ?? ''}
          className={`${fieldClassName} py-3`}
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="product-image" className={labelClassName}>
          صورة المنتج
        </label>
        {product?.imageUrl && (
          <img
            src={product.imageUrl}
            alt=""
            className="h-32 w-32 rounded-xl object-cover"
          />
        )}
        <input
          id="product-image"
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          required={!product?.imageUrl}
          className="min-h-11 w-full rounded-xl border border-input bg-input file:me-3 file:min-h-11 file:border-0 file:bg-muted file:px-4 file:text-foreground"
        />
        <p className="text-sm text-muted-foreground">JPEG أو PNG أو WebP حتى 4 ميجا</p>
      </div>

      <label className="flex min-h-11 items-center gap-3 text-base font-semibold">
        <input
          name="isActive"
          type="checkbox"
          defaultChecked={product?.isActive ?? true}
          className="size-5 accent-accent"
        />
        ظاهر في المتجر
      </label>

      {error && (
        <p role="alert" className={errorClassName}>
          {error}
        </p>
      )}

      <button type="submit" disabled={isSaving} className={`${primaryButtonClassName} w-full`}>
        {isSaving ? 'جاري الحفظ...' : product ? 'حفظ التعديلات' : 'إضافة المنتج'}
      </button>
    </form>
  )
}
