'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCart } from './cart-provider'
import { primaryButtonClassName } from '@/lib/ui-classes'

export function StoreHeader() {
  const { itemCount, openCart } = useCart()

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-background/95 px-4 py-3 backdrop-blur">
      <Link href="/" className="flex items-center gap-3 rounded-xl" aria-label="كليدج، الصفحة الرئيسية">
        <span className="grid size-11 place-items-center rounded-xl bg-logo-surface p-1.5">
          <Image
            src="/images/kledje-logo.jpeg"
            alt=""
            width={44}
            height={44}
            className="size-full object-contain"
          />
        </span>
        <span className="text-xl font-bold tracking-tight">kledje</span>
      </Link>

      <button
        type="button"
        onClick={openCart}
        className={`${primaryButtonClassName} gap-2`}
      >
        <span>السلة</span>
        <span className="min-w-6 rounded-full bg-background px-2 text-sm text-foreground tabular-nums">
          {itemCount}
        </span>
      </button>
    </header>
  )
}
