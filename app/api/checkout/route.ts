import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { cart, total: grandTotal } = body;

    if (!cart || cart.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }

    const subtotal = cart.reduce((sum: number, item: any) => sum + (Number(item.price) * item.quantity), 0);
    const tax = subtotal * 0.12; 

    const sale = await prisma.$transaction(async (tx) => {
      const newSale = await tx.sale.create({
        data: {
          total: subtotal,     
          tax: tax,              
          grandTotal: grandTotal, 
          paymentMethod: "cash",  
          items: {
            create: cart.map((item: any) => ({
              productId: item.id,
              quantity: item.quantity,
              price: item.price,
              subtotal: Number(item.price) * item.quantity, 
            })),
          },
        },
      });

      for (const item of cart) {
        const product = await tx.product.update({
          where: { id: item.id },
          data: {
            stock: {
              decrement: item.quantity,
            },
          },
        });

        if (product.stock < 0) {
          throw new Error(`Insufficient stock for ${product.name}`);
        }
      }

      return newSale;
    });

    try {
      await fetch("YOUR_N8N_WEBHOOK_URL_HERE", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          saleId: sale.id,
          total: grandTotal,
          items: cart,
          timestamp: new Date().toISOString(),
        }),
      });
    } catch (n8nError) {
      console.error("n8n Sync Failed:", n8nError);
    }

    return NextResponse.json({ success: true, saleId: sale.id });

  } catch (error: any) {
    console.error("Checkout Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to finalize build" },
      { status: 500 }
    );
  }
}