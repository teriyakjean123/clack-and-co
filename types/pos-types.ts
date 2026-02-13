import { Product } from "@prisma/client"

// This forces CartItem to include EVERYTHING from Product + quantity
export type CartItem = Product & {
  quantity: number
}