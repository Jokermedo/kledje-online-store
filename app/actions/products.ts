'use server'

import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import type { ActionResult } from '@/lib/action-result'
import { db } from '@/lib/db'
import { products } from '@/lib/db/schema'
import { toCents } from '@/lib/format'
import { requireAdmin } from '@/lib/session'
import { productInputSchema } from '@/lib/validation'

const INVALID_PRODUCT_RESULT: ActionResult = {
  ok: false,
  error: 'راجعي بيانات المنتج والصورة',
}

function refreshStore() {
  revalidatePath('/')
  revalidatePath('/admin')
}

export async function createProductAction(input: unknown): Promise<ActionResult> {
  await requireAdmin()
  const parsed = productInputSchema.safeParse(input)
  if (!parsed.success) return INVALID_PRODUCT_RESULT

  const { price, ...fields } = parsed.data
  await db.insert(products).values({ ...fields, priceCents: toCents(price) })
  refreshStore()
  return { ok: true }
}

export async function updateProductAction(
  productId: number,
  input: unknown,
): Promise<ActionResult> {
  await requireAdmin()
  const parsed = productInputSchema.safeParse(input)
  if (!parsed.success || !Number.isInteger(productId) || productId <= 0) {
    return INVALID_PRODUCT_RESULT
  }

  const { price, ...fields } = parsed.data
  const updated = await db
    .update(products)
    .set({ ...fields, priceCents: toCents(price), updatedAt: new Date() })
    .where(eq(products.id, productId))
    .returning({ id: products.id })

  if (updated.length === 0) return { ok: false, error: 'المنتج غير موجود' }
  refreshStore()
  return { ok: true }
}

export async function setProductActiveAction(
  productId: number,
  isActive: boolean,
): Promise<ActionResult> {
  await requireAdmin()
  if (!Number.isInteger(productId) || productId <= 0) {
    return { ok: false, error: 'المنتج غير موجود' }
  }

  const updated = await db
    .update(products)
    .set({ isActive, updatedAt: new Date() })
    .where(eq(products.id, productId))
    .returning({ id: products.id })

  if (updated.length === 0) return { ok: false, error: 'المنتج غير موجود' }
  refreshStore()
  return { ok: true }
}
