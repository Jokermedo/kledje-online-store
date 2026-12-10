'use client'

import Image from 'next/image'
import { useEffect, useId, useState, type FormEvent } from 'react'
import { placeOrderAction } from '@/app/actions/orders'
import { formatPrice } from '@/lib/format'
import {
  errorClassName,
  fieldClassName,
  labelClassName,
  primaryButtonClassName,
  secondaryButtonClassName,
} from '@/lib/ui-classes'
import { useCart } from './cart-provider'

type Confirmation = { orderNumber: string; totalCents: number }

export function CartSheet() {
  const { isOpen, closeCart, lines, subtotalCents, setQuantity, removeProduct, clearCart } =
    useCart()
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const titleId = useId()

  useEffect(() => {
    if (!isOpen) return
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') closeCart()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, closeCart])

  if (!isOpen) return null

  function handleClose() {
    setConfirmation(null)
    setError(null)
    closeCart()
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    setIsSubmitting(true)
    setError(null)

    try {
      const result = await placeOrderAction({
        customerName: String(form.get('customerName') ?? ''),
        customerPhone: String(form.get('customerPhone') ?? ''),
        customerAddress: String(form.get('customerAddress') ?? ''),
        notes: String(form.get('notes') ?? ''),
        items: lines.map((line) => ({
          productId: line.product.id,
          quantity: line.quantity,
        })),
      })

      if (!result.ok) {
        setError(result.error)
        return
      }
      setConfirmation({ orderNumber: result.orderNumber, totalCents: result.totalCents })
      clearCart()
    } catch {
      setError('تعذر إرسال الطلب، حاولي مرة أخرى')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center md:items-center">
      <button
        type="button"
        aria-label="إغلاق السلة"
        tabIndex={-1}
        onClick={handleClose}
        className="absolute inset-0 bg-background/75 backdrop-blur-sm"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="animate-sheet-up relative flex max-h-[92dvh] w-full flex-col rounded-t-2xl border border-border bg-card md:max-w-lg md:rounded-2xl"
      >
        <header className="flex items-center justify-between gap-3 border-b border-border px-5 py-4">
          <h2 id={titleId} className="text-xl font-bold">
            {confirmation ? 'تم استلام طلبك' : 'سلة المشتريات'}
          </h2>
          <button type="button" onClick={handleClose} className={secondaryButtonClassName}>
            إغلاق
          </button>
        </header>

        <div className="flex flex-col gap-6 overflow-y-auto px-5 py-5">
          {confirmation && (
            <div className="flex flex-col gap-3">
              <p className="text-pretty leading-relaxed">
                شكراً ليكِ. هنتواصل معاكِ على موبايلك لتأكيد الطلب.
              </p>
              <p className="rounded-xl bg-muted px-4 py-3">
                رقم الطلب:{' '}
                <span dir="ltr" className="font-mono font-bold">
                  {confirmation.orderNumber}
                </span>
              </p>
              <p>
                الإجمالي: <span className="font-bold">{formatPrice(confirmation.totalCents)}</span>
              </p>
            </div>
          )}

          {!confirmation && lines.length === 0 && (
            <p className="text-muted-foreground">السلة فاضية. اختاري منتج من المتجر.</p>
          )}

          {!confirmation && lines.length > 0 && (
            <>
              <ul className="flex flex-col gap-3">
                {lines.map(({ product, quantity }) => (
                  <li
                    key={product.id}
                    className="flex items-center gap-3 rounded-xl border border-border p-3"
                  >
                    <span className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                      {product.imageUrl && (
                        <img
                          src={product.imageUrl}
                          alt=""
                          className="size-full object-cover"
                        />
                      )}
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <p className="truncate font-bold">{product.name}</p>
                      <p className="text-sm text-muted-foreground tabular-nums">
                        {formatPrice(product.priceCents * quantity)}
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={`تقليل كمية ${product.name}`}
                          onClick={() => setQuantity(product.id, quantity - 1)}
                          className={`${secondaryButtonClassName} size-11 px-0`}
                        >
                          −
                        </button>
                        <span className="min-w-8 text-center font-bold tabular-nums">{quantity}</span>
                        <button
                          type="button"
                          aria-label={`زيادة كمية ${product.name}`}
                          onClick={() => setQuantity(product.id, quantity + 1)}
                          disabled={quantity >= product.stock}
                          className={`${secondaryButtonClassName} size-11 px-0`}
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => removeProduct(product.id)}
                          className="me-auto min-h-11 px-2 text-sm font-semibold text-destructive"
                        >
                          إزالة
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="flex items-center justify-between text-lg font-bold">
                <span>الإجمالي</span>
                <span className="tabular-nums">{formatPrice(subtotalCents)}</span>
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="text-lg font-bold">بيانات التوصيل</h3>

                <div className="flex flex-col gap-2">
                  <label htmlFor="customerName" className={labelClassName}>
                    الاسم بالكامل
                  </label>
                  <input
                    id="customerName"
                    name="customerName"
                    required
                    minLength={2}
                    autoComplete="name"
                    className={fieldClassName}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="customerPhone" className={labelClassName}>
                    رقم الموبايل
                  </label>
                  <input
                    id="customerPhone"
                    name="customerPhone"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    placeholder="01xxxxxxxxx"
                    className={fieldClassName}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="customerAddress" className={labelClassName}>
                    العنوان
                  </label>
                  <textarea
                    id="customerAddress"
                    name="customerAddress"
                    required
                    minLength={5}
                    rows={3}
                    autoComplete="street-address"
                    className={`${fieldClassName} min-h-24 py-3`}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="notes" className={labelClassName}>
                    ملاحظات (اختياري)
                  </label>
                  <textarea id="notes" name="notes" rows={2} className={`${fieldClassName} py-3`} />
                </div>

                {error && (
                  <p role="alert" className={errorClassName}>
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`${primaryButtonClassName} w-full`}
                >
                  {isSubmitting ? 'جاري إرسال الطلب...' : 'تأكيد الطلب'}
                </button>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  )
}
