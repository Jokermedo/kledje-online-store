import { redirect } from 'next/navigation'
import { AdminTabs } from '@/components/admin/admin-tabs'
import { AdminAccessPanel } from '@/components/admin/admin-access-panel'
import { OrderManager } from '@/components/admin/order-manager'
import { ProductManager } from '@/components/admin/product-manager'
import { SignOutButton } from '@/components/admin/sign-out-button'
import { getAdminDashboardData } from '@/lib/queries'
import { getCurrentUser } from '@/lib/session'

export const dynamic = 'force-dynamic'

export default async function AdminPage() {
  const currentUser = await getCurrentUser()
  if (!currentUser) redirect('/admin/sign-in')

  if (currentUser.role !== 'admin') {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-sm flex-col justify-center gap-5 px-5 py-10">
        <h1 className="text-2xl font-bold">الحساب ده مش مصرح له بالدخول</h1>
        <p className="text-pretty text-muted-foreground">
          اطلبي من مسؤول المتجر إضافتك كمسؤول، أو سجلي الدخول بحساب تاني.
        </p>
        <SignOutButton />
      </main>
    )
  }

  const data = await getAdminDashboardData()

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col gap-6 px-4 py-6 md:px-8">
      <header className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <p className="text-sm text-muted-foreground">لوحة تحكم كليدج</p>
          <h1 className="truncate text-2xl font-bold">أهلاً، {currentUser.name}</h1>
        </div>
        <SignOutButton />
      </header>

      <AdminTabs
        tabs={[
          {
            id: 'products',
            label: `المنتجات (${data.products.length})`,
            content: <ProductManager products={data.products} />,
          },
          {
            id: 'orders',
            label: `الطلبات (${data.orders.length})`,
            content: <OrderManager orders={data.orders} />,
          },
          {
            id: 'admins',
            label: 'المسؤولين',
            content: <AdminAccessPanel admins={data.admins} />,
          },
        ]}
      />
    </main>
  )
}
