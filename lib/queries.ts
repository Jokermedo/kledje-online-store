import { and, asc, desc, eq, inArray } from 'drizzle-orm'
import { db } from '@/lib/db'
import { orderItems, orders, products, user } from '@/lib/db/schema'

export function getActiveProducts() {
  return db
    .select()
    .from(products)
    .where(eq(products.isActive, true))
    .orderBy(desc(products.createdAt))
}

export async function getActiveProductById(id: number) {
  const [product] = await db
    .select({
      id: products.id,
      name: products.name,
      description: products.description,
      category: products.category,
      priceCents: products.priceCents,
      stock: products.stock,
      imageUrl: products.imageUrl,
    })
    .from(products)
    .where(and(eq(products.id, id), eq(products.isActive, true)))
    .limit(1)

  return product ?? null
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
