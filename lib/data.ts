// Central mock data for the Smart Stock Management System.
// All data is in-memory sample data for demo purposes.

export type Category =
  | 'Beverages'
  | 'Snacks'
  | 'Dairy'
  | 'Produce'
  | 'Household'
  | 'Personal Care'
  | 'Bakery'

export interface Product {
  id: string
  sku: string
  name: string
  category: Category
  supplierId: string
  costPrice: number
  sellPrice: number
  stock: number
  reorderPoint: number
  // Units sold per day over the last 14 days (oldest -> newest)
  salesHistory: number[]
  lastRestocked: string
}

export interface Supplier {
  id: string
  name: string
  contact: string
  email: string
  phone: string
  categories: Category[]
  rating: number // 0-5
  onTimeRate: number // 0-100 %
  leadTimeDays: number
  status: 'active' | 'on-hold'
}

export interface InvoiceItem {
  productId: string
  name: string
  quantity: number
  unitPrice: number
}

export interface Invoice {
  id: string
  number: string
  customer: string
  date: string
  status: 'paid' | 'pending' | 'overdue'
  items: InvoiceItem[]
}

export const categories: Category[] = [
  'Beverages',
  'Snacks',
  'Dairy',
  'Produce',
  'Household',
  'Personal Care',
  'Bakery',
]

function history(base: number, variance: number): number[] {
  const seed = base * 7 + variance
  const out: number[] = []
  for (let i = 0; i < 14; i++) {
    const wobble = Math.sin(seed + i * 0.9) * variance
    const trend = i * (variance / 40)
    out.push(Math.max(0, Math.round(base + wobble + trend)))
  }
  return out
}

export const suppliers: Supplier[] = [
  {
    id: 'sup-1',
    name: 'GreenField Distributors',
    contact: 'Amara Okafor',
    email: 'orders@greenfield.co',
    phone: '+1 (415) 555-0182',
    categories: ['Produce', 'Dairy'],
    rating: 4.7,
    onTimeRate: 96,
    leadTimeDays: 2,
    status: 'active',
  },
  {
    id: 'sup-2',
    name: 'Summit Beverage Co.',
    contact: 'Diego Martins',
    email: 'sales@summitbev.com',
    phone: '+1 (312) 555-0148',
    categories: ['Beverages'],
    rating: 4.4,
    onTimeRate: 91,
    leadTimeDays: 3,
    status: 'active',
  },
  {
    id: 'sup-3',
    name: 'Crestline Snacks',
    contact: 'Priya Nair',
    email: 'hello@crestline.io',
    phone: '+1 (206) 555-0110',
    categories: ['Snacks', 'Bakery'],
    rating: 4.1,
    onTimeRate: 84,
    leadTimeDays: 4,
    status: 'active',
  },
  {
    id: 'sup-4',
    name: 'Harbor Home Goods',
    contact: 'Wei Chen',
    email: 'supply@harborhome.com',
    phone: '+1 (718) 555-0175',
    categories: ['Household', 'Personal Care'],
    rating: 3.8,
    onTimeRate: 78,
    leadTimeDays: 6,
    status: 'on-hold',
  },
  {
    id: 'sup-5',
    name: 'Aurora Fresh Farms',
    contact: 'Sofia Reyes',
    email: 'orders@aurorafarms.com',
    phone: '+1 (503) 555-0163',
    categories: ['Produce', 'Bakery'],
    rating: 4.9,
    onTimeRate: 98,
    leadTimeDays: 1,
    status: 'active',
  },
]

export const products: Product[] = [
  {
    id: 'p-1',
    sku: 'BEV-1001',
    name: 'Sparkling Water 500ml',
    category: 'Beverages',
    supplierId: 'sup-2',
    costPrice: 0.55,
    sellPrice: 1.25,
    stock: 42,
    reorderPoint: 60,
    salesHistory: history(18, 6),
    lastRestocked: '2026-06-28',
  },
  {
    id: 'p-2',
    sku: 'BEV-1002',
    name: 'Cold Brew Coffee 1L',
    category: 'Beverages',
    supplierId: 'sup-2',
    costPrice: 2.1,
    sellPrice: 4.5,
    stock: 128,
    reorderPoint: 40,
    salesHistory: history(9, 4),
    lastRestocked: '2026-07-02',
  },
  {
    id: 'p-3',
    sku: 'SNK-2001',
    name: 'Sea Salt Potato Chips',
    category: 'Snacks',
    supplierId: 'sup-3',
    costPrice: 0.9,
    sellPrice: 2.25,
    stock: 15,
    reorderPoint: 50,
    salesHistory: history(22, 8),
    lastRestocked: '2026-06-20',
  },
  {
    id: 'p-4',
    sku: 'DRY-3001',
    name: 'Whole Milk 1 Gallon',
    category: 'Dairy',
    supplierId: 'sup-1',
    costPrice: 2.4,
    sellPrice: 4.2,
    stock: 8,
    reorderPoint: 30,
    salesHistory: history(25, 5),
    lastRestocked: '2026-07-05',
  },
  {
    id: 'p-5',
    sku: 'DRY-3002',
    name: 'Greek Yogurt 32oz',
    category: 'Dairy',
    supplierId: 'sup-1',
    costPrice: 3.1,
    sellPrice: 5.75,
    stock: 64,
    reorderPoint: 25,
    salesHistory: history(11, 4),
    lastRestocked: '2026-07-03',
  },
  {
    id: 'p-6',
    sku: 'PRD-4001',
    name: 'Organic Bananas (lb)',
    category: 'Produce',
    supplierId: 'sup-5',
    costPrice: 0.35,
    sellPrice: 0.79,
    stock: 210,
    reorderPoint: 80,
    salesHistory: history(30, 10),
    lastRestocked: '2026-07-07',
  },
  {
    id: 'p-7',
    sku: 'PRD-4002',
    name: 'Avocado (each)',
    category: 'Produce',
    supplierId: 'sup-5',
    costPrice: 0.6,
    sellPrice: 1.49,
    stock: 34,
    reorderPoint: 45,
    salesHistory: history(20, 7),
    lastRestocked: '2026-07-04',
  },
  {
    id: 'p-8',
    sku: 'HH-5001',
    name: 'Dish Soap 24oz',
    category: 'Household',
    supplierId: 'sup-4',
    costPrice: 1.2,
    sellPrice: 3.49,
    stock: 88,
    reorderPoint: 30,
    salesHistory: history(6, 3),
    lastRestocked: '2026-06-25',
  },
  {
    id: 'p-9',
    sku: 'PC-6001',
    name: 'Bar Soap 3-pack',
    category: 'Personal Care',
    supplierId: 'sup-4',
    costPrice: 1.75,
    sellPrice: 4.25,
    stock: 12,
    reorderPoint: 35,
    salesHistory: history(8, 3),
    lastRestocked: '2026-06-18',
  },
  {
    id: 'p-10',
    sku: 'BK-7001',
    name: 'Sourdough Loaf',
    category: 'Bakery',
    supplierId: 'sup-5',
    costPrice: 1.4,
    sellPrice: 3.99,
    stock: 26,
    reorderPoint: 20,
    salesHistory: history(16, 6),
    lastRestocked: '2026-07-08',
  },
  {
    id: 'p-11',
    sku: 'SNK-2002',
    name: 'Trail Mix 8oz',
    category: 'Snacks',
    supplierId: 'sup-3',
    costPrice: 1.6,
    sellPrice: 3.75,
    stock: 54,
    reorderPoint: 30,
    salesHistory: history(10, 4),
    lastRestocked: '2026-07-01',
  },
  {
    id: 'p-12',
    sku: 'BK-7002',
    name: 'Blueberry Muffin 4-pack',
    category: 'Bakery',
    supplierId: 'sup-3',
    costPrice: 2.2,
    sellPrice: 5.49,
    stock: 5,
    reorderPoint: 18,
    salesHistory: history(14, 5),
    lastRestocked: '2026-06-30',
  },
]

export const invoices: Invoice[] = [
  {
    id: 'inv-1',
    number: 'INV-2041',
    customer: 'Riverside Cafe',
    date: '2026-07-08',
    status: 'paid',
    items: [
      { productId: 'p-2', name: 'Cold Brew Coffee 1L', quantity: 24, unitPrice: 4.5 },
      { productId: 'p-10', name: 'Sourdough Loaf', quantity: 12, unitPrice: 3.99 },
    ],
  },
  {
    id: 'inv-2',
    number: 'INV-2042',
    customer: 'Downtown Deli',
    date: '2026-07-08',
    status: 'pending',
    items: [
      { productId: 'p-4', name: 'Whole Milk 1 Gallon', quantity: 15, unitPrice: 4.2 },
      { productId: 'p-5', name: 'Greek Yogurt 32oz', quantity: 10, unitPrice: 5.75 },
      { productId: 'p-7', name: 'Avocado (each)', quantity: 40, unitPrice: 1.49 },
    ],
  },
  {
    id: 'inv-3',
    number: 'INV-2043',
    customer: 'Hillcrest Market',
    date: '2026-07-06',
    status: 'paid',
    items: [
      { productId: 'p-6', name: 'Organic Bananas (lb)', quantity: 80, unitPrice: 0.79 },
      { productId: 'p-3', name: 'Sea Salt Potato Chips', quantity: 36, unitPrice: 2.25 },
    ],
  },
  {
    id: 'inv-4',
    number: 'INV-2044',
    customer: 'Corner Convenience',
    date: '2026-07-02',
    status: 'overdue',
    items: [
      { productId: 'p-1', name: 'Sparkling Water 500ml', quantity: 48, unitPrice: 1.25 },
      { productId: 'p-11', name: 'Trail Mix 8oz', quantity: 20, unitPrice: 3.75 },
    ],
  },
  {
    id: 'inv-5',
    number: 'INV-2045',
    customer: 'Sunset Grocers',
    date: '2026-07-09',
    status: 'pending',
    items: [
      { productId: 'p-8', name: 'Dish Soap 24oz', quantity: 24, unitPrice: 3.49 },
      { productId: 'p-9', name: 'Bar Soap 3-pack', quantity: 18, unitPrice: 4.25 },
      { productId: 'p-12', name: 'Blueberry Muffin 4-pack', quantity: 12, unitPrice: 5.49 },
    ],
  },
]

// ---- helpers ----

export function invoiceTotal(invoice: Invoice): number {
  return invoice.items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0)
}

export function supplierById(id: string): Supplier | undefined {
  return suppliers.find((s) => s.id === id)
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)
}
