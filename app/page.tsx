import { PrismaClient, Product } from "@prisma/client"
import { POSLayout } from "@/components/pos/pos-layout"

const prisma = new PrismaClient()

export default async function Page() {
  // 1. SIMULATE LOADING: This forces the loading.tsx to show for 1.5s
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // 2. Fetch raw products
  const productsData = await prisma.product.findMany({
    orderBy: { category: 'asc' },
  })

  // 3. Clean the data (Decimal -> Number, Dates -> String)
  const products = productsData.map((product: Product) => ({
    ...product,
    price: Number(product.price),              // Fixes Decimal crash
    discount: product.discount ? Number(product.discount) : 0, 
    createdAt: product.createdAt.toISOString(), // Fixes Date crash
    updatedAt: product.updatedAt.toISOString(), 
  }))

  return <POSLayout initialProducts={products} />
}