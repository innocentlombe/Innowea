import { Product, Employee, Customer, Order, Transaction, Expense, AuditLog, Campaign, User } from './types';

export const INITIAL_USERS: User[] = [
  {
    id: 'u1',
    name: 'Innocent Lombe',
    role: 'CEO',
    email: 'ceo@innowear.com',
    pin: '7777',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    branch: 'Flagship - Casablanca'
  },
  {
    id: 'u2',
    name: 'Amina Benali',
    role: 'Manager',
    email: 'amina@innowear.com',
    pin: '1234',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250',
    branch: 'Flagship - Casablanca'
  },
  {
    id: 'u3',
    name: 'Karim Tazi',
    role: 'Cashier',
    email: 'karim@innowear.com',
    pin: '1111',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    branch: 'Flagship - Casablanca'
  },
  {
    id: 'u4',
    name: 'Fatima Zahra',
    role: 'HR',
    email: 'fatima@innowear.com',
    pin: '2222',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250',
    branch: 'Headquarters - Rabat'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Royal Executive Tuxedo Suit',
    category: 'Men Suits',
    price: 850.00,
    costPrice: 320.00,
    supplier: 'Milan Luxury Textiles',
    minStockAlert: 3,
    barcode: '880123456701',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=600',
    featured: true,
    variants: [
      { size: 'M', color: 'Midnight Blue', colorCode: '#1e293b', sku: 'RET-MB-M', stock: 5 },
      { size: 'L', color: 'Midnight Blue', colorCode: '#1e293b', sku: 'RET-MB-L', stock: 8 },
      { size: 'XL', color: 'Obsidian Black', colorCode: '#09090b', sku: 'RET-OB-XL', stock: 4 },
      { size: 'M', color: 'Royal Gold', colorCode: '#d97706', sku: 'RET-RG-M', stock: 2 }
    ]
  },
  {
    id: 'p2',
    name: 'Sultana Velvet Evening Gown',
    category: 'Women Dresses',
    price: 1200.00,
    costPrice: 450.00,
    supplier: 'Paris Couture Atelier',
    minStockAlert: 2,
    barcode: '880123456702',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&q=80&w=600',
    featured: true,
    variants: [
      { size: 'S', color: 'Emerald Green', colorCode: '#065f46', sku: 'SVG-EG-S', stock: 3 },
      { size: 'M', color: 'Emerald Green', colorCode: '#065f46', sku: 'SVG-EG-M', stock: 6 },
      { size: 'L', color: 'Royal Gold', colorCode: '#d97706', sku: 'SVG-RG-L', stock: 3 }
    ]
  },
  {
    id: 'p3',
    name: 'Artisan Calfskin Oxford Shoes',
    category: 'Footwear',
    price: 340.00,
    costPrice: 130.00,
    supplier: 'Firenze LeatherCraft',
    minStockAlert: 5,
    barcode: '880123456703',
    image: 'https://images.unsplash.com/photo-1533867617858-e7d97e0afd8b?auto=format&fit=crop&q=80&w=600',
    featured: true,
    variants: [
      { size: 'M', color: 'Cognac Brown', colorCode: '#78350f', sku: 'ACO-CB-41', stock: 10 },
      { size: 'L', color: 'Obsidian Black', colorCode: '#09090b', sku: 'ACO-OB-42', stock: 12 },
      { size: 'XL', color: 'Obsidian Black', colorCode: '#09090b', sku: 'ACO-OB-43', stock: 4 }
    ]
  },
  {
    id: 'p4',
    name: 'Silk Brocade Traditional Kaftan',
    category: 'Traditional',
    price: 650.00,
    costPrice: 240.00,
    supplier: 'Maghreb Artisan Guild',
    minStockAlert: 4,
    barcode: '880123456704',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600',
    featured: true,
    variants: [
      { size: 'S', color: 'Ivory White', colorCode: '#f3f4f6', sku: 'SBK-IW-S', stock: 7 },
      { size: 'M', color: 'Royal Gold', colorCode: '#d97706', sku: 'SBK-RG-M', stock: 9 },
      { size: 'L', color: 'Midnight Blue', colorCode: '#1e293b', sku: 'SBK-MB-L', stock: 5 }
    ]
  },
  {
    id: 'p5',
    name: 'Cashmere Ribbed Knit Pullover',
    category: 'Luxury Casual',
    price: 290.00,
    costPrice: 95.00,
    supplier: 'Scottish Woolens Ltd',
    minStockAlert: 6,
    barcode: '880123456705',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=600',
    variants: [
      { size: 'S', color: 'Charcoal Grey', colorCode: '#3f3f46', sku: 'CRK-CG-S', stock: 8 },
      { size: 'M', color: 'Charcoal Grey', colorCode: '#3f3f46', sku: 'CRK-CG-M', stock: 14 },
      { size: 'L', color: 'Ivory White', colorCode: '#f3f4f6', sku: 'CRK-IW-L', stock: 10 }
    ]
  },
  {
    id: 'p6',
    name: 'Handcrafted Gold-Buckle Belt',
    category: 'Accessories',
    price: 180.00,
    costPrice: 50.00,
    supplier: 'Madrid Atelier',
    minStockAlert: 10,
    barcode: '880123456706',
    image: 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&q=80&w=600',
    variants: [
      { size: 'M', color: 'Cognac Brown', colorCode: '#78350f', sku: 'HGB-CB-M', stock: 18 },
      { size: 'L', color: 'Obsidian Black', colorCode: '#09090b', sku: 'HGB-OB-L', stock: 25 }
    ]
  }
];

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'e1',
    name: 'Amina Benali',
    role: 'Manager',
    email: 'amina@innowear.com',
    phone: '+212 661-234567',
    salary: 18000,
    attendanceStatus: 'Present',
    lastClockIn: '08:30 AM',
    performanceScore: 96,
    salesGenerated: 45200,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'e2',
    name: 'Karim Tazi',
    role: 'Cashier',
    email: 'karim@innowear.com',
    phone: '+212 662-345678',
    salary: 11000,
    attendanceStatus: 'Present',
    lastClockIn: '09:00 AM',
    performanceScore: 91,
    salesGenerated: 28900,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'e3',
    name: 'Youssef Alami',
    role: 'Cashier',
    email: 'youssef@innowear.com',
    phone: '+212 663-456789',
    salary: 10500,
    attendanceStatus: 'Present',
    lastClockIn: '09:15 AM',
    performanceScore: 88,
    salesGenerated: 21400,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250'
  },
  {
    id: 'e4',
    name: 'Salma Bennani',
    role: 'HR',
    email: 'salma@innowear.com',
    phone: '+212 664-567890',
    salary: 14000,
    attendanceStatus: 'On Leave',
    performanceScore: 94,
    salesGenerated: 0,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250'
  }
];

export const INITIAL_CUSTOMERS: Customer[] = [
  {
    id: 'c1',
    name: 'Prince Moulay Hassan',
    phone: '+212 611-998877',
    email: 'moulay.h@royal.ma',
    tier: 'VIP',
    totalSpent: 14500.00,
    creditBalance: 0.00,
    lastVisit: '2026-12-04',
    notes: 'Prefers private VIP room fittings. Custom gold embroidery.'
  },
  {
    id: 'c2',
    name: 'Leila Chraibi',
    phone: '+212 622-443322',
    email: 'leila.c@medinvest.ma',
    tier: 'VIP',
    totalSpent: 9800.00,
    creditBalance: 650.00,
    lastVisit: '2026-12-05',
    notes: 'Credit sale balance due by end of month.'
  },
  {
    id: 'c3',
    name: 'Mehdi Bennani',
    phone: '+212 633-556677',
    email: 'mehdi@techcasa.ma',
    tier: 'Gold',
    totalSpent: 4300.00,
    creditBalance: 0.00,
    lastVisit: '2026-12-01',
    notes: 'Frequent buyer of luxury suits and oxford shoes.'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-101',
    orderNumber: 'ORD-2026-901',
    customerName: 'Prince Moulay Hassan',
    items: [{ name: 'Royal Executive Tuxedo Suit', size: 'XL', quantity: 1, price: 850 }],
    total: 850,
    status: 'Delivered',
    channel: 'In-Store POS',
    deliveryAddress: 'Royal Palace, Rabat',
    date: '2026-12-04 14:30'
  },
  {
    id: 'ord-102',
    orderNumber: 'ORD-2026-902',
    customerName: 'Leila Chraibi',
    items: [{ name: 'Sultana Velvet Evening Gown', size: 'M', quantity: 1, price: 1200 }],
    total: 1200,
    status: 'Processing',
    channel: 'Online Website',
    deliveryAddress: 'Anfa Superior, Casablanca',
    date: '2026-12-05 11:20'
  },
  {
    id: 'ord-103',
    orderNumber: 'ORD-2026-903',
    customerName: 'Mehdi Bennani',
    items: [{ name: 'Artisan Calfskin Oxford Shoes', size: 'L', quantity: 2, price: 340 }],
    total: 680,
    status: 'Shipped',
    channel: 'Android App',
    deliveryAddress: 'Twin Center Tower A, Casablanca',
    date: '2026-12-05 16:45'
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-501',
    receiptNumber: 'REC-9081',
    items: [
      { productId: 'p1', productName: 'Royal Executive Tuxedo Suit', size: 'M', color: 'Midnight Blue', quantity: 1, unitPrice: 850, total: 850 },
      { productId: 'p3', productName: 'Artisan Calfskin Oxford Shoes', size: 'L', color: 'Obsidian Black', quantity: 1, unitPrice: 340, total: 340 }
    ],
    subtotal: 1190,
    discountTotal: 90,
    taxTotal: 110,
    total: 1210,
    paymentMethod: 'Credit Card',
    paymentStatus: 'Paid',
    customerId: 'c3',
    customerName: 'Mehdi Bennani',
    cashierId: 'u3',
    cashierName: 'Karim Tazi',
    branch: 'Flagship - Casablanca',
    timestamp: '2026-12-05 15:32',
    synced: true
  },
  {
    id: 'tx-502',
    receiptNumber: 'REC-9082',
    items: [
      { productId: 'p4', productName: 'Silk Brocade Traditional Kaftan', size: 'M', color: 'Royal Gold', quantity: 1, unitPrice: 650, total: 650 }
    ],
    subtotal: 650,
    discountTotal: 0,
    taxTotal: 65,
    total: 715,
    paymentMethod: 'Mobile Money',
    paymentStatus: 'Paid',
    customerId: 'c1',
    customerName: 'Prince Moulay Hassan',
    cashierId: 'u2',
    cashierName: 'Amina Benali',
    branch: 'Flagship - Casablanca',
    timestamp: '2026-12-05 17:10',
    synced: true
  }
];

export const INITIAL_EXPENSES: Expense[] = [
  { id: 'exp-1', title: 'Flagship Boutique Monthly Rent', category: 'Rent', amount: 45000, date: '2026-12-01', approvedBy: 'Innocent Lombe (CEO)' },
  { id: 'exp-2', title: 'Milan Fabric Import Shipment', category: 'Inventory', amount: 32000, date: '2026-12-02', approvedBy: 'Innocent Lombe (CEO)' },
  { id: 'exp-3', title: 'Instagram & VIP SMS Campaign', category: 'Marketing', amount: 8500, date: '2026-12-03', approvedBy: 'Amina Benali (Manager)' },
  { id: 'exp-4', title: 'Electricity & Luxury Lighting', category: 'Utilities', amount: 3200, date: '2026-12-04', approvedBy: 'Amina Benali (Manager)' }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  { id: 'al-1', timestamp: '2026-12-05 08:30:12', user: 'Innocent Lombe (CEO)', action: 'SYSTEM_LOGIN', details: 'Successful login from secure biometric terminal', severity: 'info' },
  { id: 'al-2', timestamp: '2026-12-05 11:20:45', user: 'Amina Benali (Manager)', action: 'PRICE_OVERRIDE', details: 'Applied 10% loyalty discount for VIP customer Leila Chraibi', severity: 'warning' },
  { id: 'al-3', timestamp: '2026-12-05 14:15:00', user: 'Karim Tazi (Cashier)', action: 'CASH_DRAWER_OPEN', details: 'Manual cash drawer opening for cash change adjustment', severity: 'info' },
  { id: 'al-4', timestamp: '2026-12-05 18:00:22', user: 'Innocent Lombe (CEO)', action: 'DATABASE_BACKUP', details: 'Automated 256-bit encrypted cloud backup successful', severity: 'info' }
];

export const INITIAL_CAMPAIGNS: Campaign[] = [
  { id: 'cmp-1', title: 'Winter Royal Gala Collection Launch', channel: 'VIP WhatsApp', discountCode: 'ROYAL20', discountPercent: 20, status: 'Active', reach: 1250, conversions: 84 },
  { id: 'cmp-2', title: 'New Year Velvet & Tuxedo Promo', channel: 'Instagram', discountCode: 'INNOWEAR15', discountPercent: 15, status: 'Active', reach: 4500, conversions: 192 },
  { id: 'cmp-3', title: 'Exclusive Cashmere Season Opener', channel: 'Email', discountCode: 'CASHMERE10', discountPercent: 10, status: 'Scheduled', reach: 3000, conversions: 0 }
];
