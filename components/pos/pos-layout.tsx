"use client"

import { useState, useCallback } from "react"
import { Product } from "@prisma/client"
import { ProductGrid } from "@/components/pos/product-grid"
import { CartSidebar } from "@/components/pos/cart-sidebar"
import { CartItem, TransformedProduct } from "@/types/pos-types"

interface POSLayoutProps {
  initialProducts: TransformedProduct[]
}

export function POSLayout({ initialProducts }: POSLayoutProps) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  const addToCart = useCallback((product: TransformedProduct) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }, [])

  const updateQuantity = useCallback((id: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    )
  }, [])

  const removeItem = useCallback((id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }, [])

  // --- UPDATED CHECKOUT LOGIC ---
  const handleCheckout = async () => {
    if (cart.length === 0) return
    setIsCheckingOut(true)

    try {
      const subtotal = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0)
      const tax = subtotal * 0.12 // Corrected to 12% PH VAT
      const total = subtotal + tax

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cart, total }),
      })

      const result = await response.json()

      if (result.success) {
        alert("✅ BUILD FINALIZED! Inventory updated in PostgreSQL.")
        setCart([])
        // Instead of reloading the page, we should ideally refresh the product data
        // For now, we'll just reset the cart and notify the user
        // In a real application, we'd want to refetch the product data to reflect stock changes
      } else {
        alert(`❌ Checkout failed: ${result.error}`)
      }
    } catch (error) {
      console.error(error)
      alert("Error: Switch Terminal server is unreachable.")
    } finally {
      setIsCheckingOut(false)
    }
  }

  return (
    // 1. Added dark:bg-slate-950 to the main wrapper
    <main className="flex h-screen w-full overflow-hidden bg-slate-50 transition-colors dark:bg-slate-950">
      
      {/* 2. Added dark:border-slate-800 to the grid container */}
      <div className="flex-[7] overflow-hidden border-r border-slate-200 transition-colors dark:border-slate-800">
        <ProductGrid 
          products={initialProducts} 
          onAddToCart={addToCart} 
        />
      </div>

      {/* 3. Added dark:bg-slate-900 to the cart sidebar container */}
      <div className="flex-[3] overflow-hidden bg-white transition-colors dark:bg-slate-900">
        <CartSidebar 
          items={cart} 
          onUpdateQuantity={updateQuantity} 
          onRemove={removeItem}
          onCheckout={handleCheckout}
          isProcessing={isCheckingOut} 
        />
      </div>
    </main>
  )
}