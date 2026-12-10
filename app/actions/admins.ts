'use server'

import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import type { ActionResult } from '@/lib/action-result'
import { db } from '@/lib/db'
import { user } from '@/lib/db/schema'
import { requireAdmin } from '@/lib/session'
import { adminEmailSchema } from '@/lib/validation'

export async function promoteToAdminAction(email: unknown): Promise<ActionResult> {
  await requireAdmin()
  const parsed = adminEmailSchema.safeParse(email)
  if (!parsed.success) return { ok: false, error: 'اكتبي بريد إلكتروني صحيح' }

  const updated = await db
    .update(user)
    .set({ role: 'admin', updatedAt: new Date() })
    .where(eq(user.email, parsed.data))
    .returning({ id: user.id })

  if (updated.length === 0) {
    return { ok: false, error: 'البريد ده مش مسجل، لازم صاحبه يعمل حساب الأول' }
  }

  revalidatePath('/admin')
  return { ok: true }
}
