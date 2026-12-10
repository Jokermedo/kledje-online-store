import { asc, desc, eq, inArray } from 'drizzle-orm'
import { db } from '@/lib/db'
import { orderItems, orders, products, user } from '@/lib/db/schema'

export function getActiveProducts() {
  return db
    .select()
    .from(products)
    .where(eq(products.isActive, true))
    .orderBy(desc(products.createdAt))
}

export async function getAdminDashboardData() {
  const [productRows, orderRows, adminRows] = await Promise.all([
    db.select().from(products).orderBy(desc(products.createdAt)),
    db.select().from(orders).orderBy(desc(orders.createdAt)).limit(100),
    db
      .select({ id: user.id, name: user.name, email: user.email })
      .from(user)
      .where(eq(user.role, 'admin'))
      .orderBy(asc(user.email)),
  ])

  const itemRows =
    orderRows.length === 0
      ? []
      : await db
          .select()
          .from(orderItems)
          .where(
            inArray(
              orderItems.orderId,
              orderRows.map((order) => order.id),
            ),
          )

  return {
    products: productRows,
    orders: orderRows.map((order) => ({
      ...order,
      items: itemRows.filter((item) => item.orderId === order.id),
    })),
    admins: adminRows,
  }
}
