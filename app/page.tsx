import { Product } from "@prisma/client"
import { POSLayout } from "@/components/pos/pos-layout"
import { prisma } from "@/lib/prisma"

export default async function Page() {
  // 1. SIMULATE LOADING: This forces the loading.tsx to show for 1.5s
  // TODO: Remove this artificial delay in production - added only for demo purposes
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // 2. Fetch raw products
  const productsData = await prisma.product.findMany({
    orderBy: { category: 'asc' },
  })

  // 3. Clean the data (Decimal -> Number, Dates -> String)
  const products = productsData.map((product: Product) => ({
    ...product,
    price: Number(product.price),            
    discount: product.discount ? Number(product.discount) : null,
    createdAt: product.createdAt.toISOString(),
    updatedAt: product.updatedAt.toISOString(),
  }))

  return <POSLayout initialProducts={products} />
}