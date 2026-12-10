import Link from 'next/link'

const footerLinkClassName =
  'inline-flex min-h-11 items-center font-semibold text-foreground transition-colors hover:text-accent'

export function StoreFooter() {
  return (
    <footer className="border-t border-border bg-muted/40 px-4 py-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-1">
          <p className="text-lg font-bold">kledje</p>
          <p className="text-sm text-pretty text-muted-foreground">
            منتجات العناية والجمال من البراندات المختارة.
          </p>
        </div>
        <nav aria-label="روابط المتجر" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <Link href="/#products" className={footerLinkClassName}>
            المنتجات
          </Link>
          <Link href="/admin" className={footerLinkClassName}>
            لوحة التحكم
          </Link>
        </nav>
      </div>
      <p className="mt-6 text-center text-xs text-muted-foreground">
        كليدج {new Date().getFullYear()}
      </p>
    </footer>
  )
}
