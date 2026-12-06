export type Role = 'CEO' | 'Manager' | 'Cashier' | 'HR' | 'Accountant';

export interface User {
  id: string;
  name: string;
  role: Role;
  email: string;
  pin: string;
  avatar: string;
  branch: string;
}

export interface ProductVariant {
  size: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'Custom';
  color: string;
  colorCode: string;
  sku: string;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  category: 'Men Suits' | 'Women Dresses' | 'Footwear' | 'Accessories' | 'Luxury Casual' | 'Traditional';
  price: number;
  costPrice: number;
  variants: ProductVariant[];
  image: string;
  supplier: string;
  minStockAlert: number;
  barcode: string;
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
  discount: number; // percentage
}

export interface TransactionItem {
  productId: string;
  productName: string;
  size: string;
  color: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Transaction {
  id: string;
  receiptNumber: string;
  items: TransactionItem[];
  subtotal: number;
  discountTotal: number;
  taxTotal: number;
  total: number;
  paymentMethod: 'Cash' | 'Mobile Money' | 'Credit Card' | 'Store Credit' | 'Credit Sale';
  paymentStatus: 'Paid' | 'Pending Credit' | 'Refunded';
  customerId?: string;
  customerName?: string;
  cashierId: string;
  cashierName: string;
  branch: string;
  timestamp: string;
  synced: boolean;
  creditDueDate?: string;
  creditBalance?: number;
}

export interface Employee {
  id: string;
  name: string;
  role: Role;
  email: string;
  phone: string;
  salary: number;
  attendanceStatus: 'Present' | 'Absent' | 'On Leave' | 'Clocked Out';
  lastClockIn?: string;
  performanceScore: number; // out of 100
  salesGenerated: number;
  avatar: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  tier: 'VIP' | 'Gold' | 'Regular';
  totalSpent: number;
  creditBalance: number;
  lastVisit: string;
  notes: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  items: { name: string; size: string; quantity: number; price: number }[];
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  channel: 'In-Store POS' | 'Online Website' | 'Android App';
  deliveryAddress: string;
  date: string;
}

export interface Expense {
  id: string;
  title: string;
  category: 'Inventory' | 'Rent' | 'Salaries' | 'Marketing' | 'Utilities' | 'Logistics';
  amount: number;
  date: string;
  approvedBy: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  details: string;
  severity: 'info' | 'warning' | 'critical';
}

export interface Campaign {
  id: string;
  title: string;
  channel: 'SMS' | 'Email' | 'Instagram' | 'VIP WhatsApp';
  discountCode: string;
  discountPercent: number;
  status: 'Active' | 'Scheduled' | 'Ended';
  reach: number;
  conversions: number;
}
