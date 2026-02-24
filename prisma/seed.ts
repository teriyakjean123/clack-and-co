import { PrismaClient, Role } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🗑️  Cleaning database...')
  
  await prisma.saleItem.deleteMany({})
  await prisma.inventoryLog.deleteMany({})
  await prisma.sale.deleteMany({})
  await prisma.product.deleteMany({})
  await prisma.customer.deleteMany({})
  await prisma.user.deleteMany({})
  
  console.log('✨ Database empty. Starting seed...')

  const manager = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@analogdesk.com',
      passwordHash: 'securepass123',
      role: Role.manager,
    },
  })

  // 3. Create Inventory with realistic PHP pricing
  const products = [
    // --- KEYBOARDS ---
    { name: 'Keychron Q1 Pro (Shell White)', price: 11500.00, stock: 8, category: 'Keyboards' },
    { name: 'GMMK Pro Barebones (Black)', price: 9850.00, stock: 12, category: 'Keyboards' },
    { name: 'NuPhy Air75 v2', price: 7200.00, stock: 15, category: 'Keyboards' },
    
    // --- SWITCHES (35pcs packs) ---
    { name: 'Gateron Oil King Switches (35pcs)', price: 1450.00, stock: 40, category: 'Switches' },
    { name: 'Holy Panda X Switches (35pcs)', price: 2100.00, stock: 25, category: 'Switches' },
    { name: 'Cherry MX Red Silent (35pcs)', price: 1050.00, stock: 50, category: 'Switches' },

    // --- KEYCAPS ---
    { name: 'GMK Red Samurai Keycap Set', price: 8400.00, stock: 5, category: 'Keycaps' },
    { name: 'Drop + MiTo Cyberpunk Set', price: 6600.00, stock: 7, category: 'Keycaps' },
    { name: 'PBT Notion Keycaps', price: 4800.00, stock: 20, category: 'Keycaps' },

    // --- ACCESSORIES ---
    { name: 'Coiled Aviator Cable (White)', price: 1750.00, stock: 30, category: 'Accessories' },
    { name: 'Topographic Desk Mat (900x400)', price: 1450.00, stock: 45, category: 'Accessories' },
    { name: 'Switch Puller Tool', price: 450.00, stock: 100, category: 'Accessories' },
  ]

  for (const p of products) {
    await prisma.product.create({
      data: {
        name: p.name,
        price: p.price,
        stock: p.stock,
        category: p.category,
      }
    })
  }
  console.log(`⌨️  Created ${products.length} mechanical keyboard products in PHP`)

  await prisma.customer.create({
    data: {
      name: 'Tech Reviewer PH',
      email: 'reviewer@tech.ph',
      loyaltyPoints: 150,
    }
  })

  console.log('✅ Seeding finished. The Analog Desk is ready for the PH market!')
  console.log('⚠️  Remember to set your N8N_WEBHOOK_URL environment variable for external integrations')
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });