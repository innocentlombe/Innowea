import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Product, Employee, Customer, Order, Transaction, Expense, AuditLog, Campaign, CartItem, Role } from '../types';
import { INITIAL_USERS, INITIAL_PRODUCTS, INITIAL_EMPLOYEES, INITIAL_CUSTOMERS, INITIAL_ORDERS, INITIAL_TRANSACTIONS, INITIAL_EXPENSES, INITIAL_AUDIT_LOGS, INITIAL_CAMPAIGNS } from '../mockData';

interface AppContextType {
  currentUser: User;
  setCurrentUser: (user: User) => void;
  users: User[];
  isOnline: boolean;
  toggleOnlineStatus: () => void;
  syncQueueCount: number;
  syncData: () => void;
  
  // Products & Inventory
  products: Product[];
  addProduct: (product: Product) => void;
  updateProductStock: (productId: string, variantSku: string, delta: number) => void;
  
  // POS Cart & Checkout
  cart: CartItem[];
  addToCart: (product: Product, variant: ProductVariantRef) => void;
  removeFromCart: (index: number) => void;
  updateCartQuantity: (index: number, qty: number) => void;
  clearCart: () => void;
  completeTransaction: (paymentMethod: Transaction['paymentMethod'], customerId?: string, discountTotal?: number) => Transaction;
  
  // Data lists
  employees: Employee[];
  customers: Customer[];
  orders: Order[];
  transactions: Transaction[];
  expenses: Expense[];
  auditLogs: AuditLog[];
  campaigns: Campaign[];
  
  // Actions
  addCustomer: (cust: Omit<Customer, 'id' | 'totalSpent' | 'creditBalance' | 'lastVisit'>) => void;
  addExpense: (exp: Omit<Expense, 'id'>) => void;
  addAuditLog: (action: string, details: string, severity?: AuditLog['severity']) => void;
  updateEmployeeAttendance: (empId: string, status: Employee['attendanceStatus']) => void;
  
  // UI Navigation & Modals
  activeTab: string;
  setActiveTab: (tab: string) => void;
  platformMode: 'Computer' | 'Android' | 'Website';
  setPlatformMode: (mode: 'Computer' | 'Android' | 'Website') => void;
  brandTheme: 'Black + Gold' | 'Blue + Black + Gold' | 'Blue + Black';
  setBrandTheme: (theme: 'Black + Gold' | 'Blue + Black + Gold' | 'Blue + Black') => void;
}

export interface ProductVariantRef {
  size: 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL' | 'Custom';
  color: string;
  sku: string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users] = useState<User[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USERS[0]); // Default CEO Innocent Lombe
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [syncQueueCount, setSyncQueueCount] = useState<number>(2);

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('innowear_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [employees, setEmployees] = useState<Employee[]>(() => {
    const saved = localStorage.getItem('innowear_employees');
    return saved ? JSON.parse(saved) : INITIAL_EMPLOYEES;
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('innowear_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('innowear_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('innowear_transactions');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('innowear_expenses');
    return saved ? JSON.parse(saved) : INITIAL_EXPENSES;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem('innowear_audit');
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  const [campaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);

  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeTab, setActiveTab] = useState<string>('command-centre');
  const [platformMode, setPlatformMode] = useState<'Computer' | 'Android' | 'Website'>('Computer');
  const [brandTheme, setBrandTheme] = useState<'Black + Gold' | 'Blue + Black + Gold' | 'Blue + Black'>('Black + Gold');

  useEffect(() => {
    localStorage.setItem('innowear_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('innowear_employees', JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem('innowear_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('innowear_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('innowear_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('innowear_expenses', JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem('innowear_audit', JSON.stringify(auditLogs));
  }, [auditLogs]);

  const toggleOnlineStatus = () => {
    const next = !isOnline;
    setIsOnline(next);
    addAuditLog('NETWORK_STATUS_CHANGE', `System switched to ${next ? 'ONLINE' : 'OFFLINE (Local SQLite / IndexedDB sync buffer active)'}`, next ? 'info' : 'warning');
  };

  const syncData = () => {
    setSyncQueueCount(0);
    setTransactions(prev => prev.map(t => ({ ...t, synced: true })));
    addAuditLog('OFFLINE_SYNC', 'Successfully synchronized local POS transactions with central cloud database without data duplication', 'info');
  };

  const addAuditLog = (action: string, details: string, severity: AuditLog['severity'] = 'info') => {
    const newLog: AuditLog = {
      id: 'al-' + Date.now(),
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      user: `${currentUser.name} (${currentUser.role})`,
      action,
      details,
      severity
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const addProduct = (product: Product) => {
    setProducts(prev => [product, ...prev]);
    addAuditLog('INVENTORY_ADD', `Added new product ${product.name} (${product.category})`, 'info');
  };

  const updateProductStock = (productId: string, variantSku: string, delta: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id !== productId) return p;
      return {
        ...p,
        variants: p.variants.map(v => {
          if (v.sku !== variantSku) return v;
          return { ...v, stock: Math.max(0, v.stock + delta) };
        })
      };
    }));
    addAuditLog('STOCK_ADJUSTMENT', `Adjusted stock for product ID ${productId}, variant ${variantSku} by ${delta}`, 'warning');
  };

  const addToCart = (product: Product, variantRef: ProductVariantRef) => {
    const targetVariant = product.variants.find(v => v.sku === variantRef.sku);
    if (!targetVariant || targetVariant.stock <= 0) return;

    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id && item.variant.sku === variantRef.sku);
      if (existingIndex > -1) {
        const copy = [...prev];
        if (copy[existingIndex].quantity < targetVariant.stock) {
          copy[existingIndex].quantity += 1;
        }
        return copy;
      } else {
        return [...prev, { product, variant: targetVariant, quantity: 1, discount: 0 }];
      }
    });
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const updateCartQuantity = (index: number, qty: number) => {
    if (qty <= 0) {
      removeFromCart(index);
      return;
    }
    setCart(prev => {
      const copy = [...prev];
      if (qty <= copy[index].variant.stock) {
        copy[index].quantity = qty;
      }
      return copy;
    });
  };

  const clearCart = () => setCart([]);

  const completeTransaction = (paymentMethod: Transaction['paymentMethod'], customerId?: string, discountTotal = 0): Transaction => {
    const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    const taxTotal = Math.round((subtotal - discountTotal) * 0.1 * 100) / 100;
    const total = Math.round((subtotal - discountTotal + taxTotal) * 100) / 100;

    const txItems = cart.map(item => ({
      productId: item.product.id,
      productName: item.product.name,
      size: item.variant.size,
      color: item.variant.color,
      quantity: item.quantity,
      unitPrice: item.product.price,
      total: item.product.price * item.quantity
    }));

    const customer = customers.find(c => c.id === customerId);

    const newTx: Transaction = {
      id: 'tx-' + Date.now(),
      receiptNumber: 'REC-' + Math.floor(1000 + Math.random() * 9000),
      items: txItems,
      subtotal,
      discountTotal,
      taxTotal,
      total,
      paymentMethod,
      paymentStatus: paymentMethod === 'Credit Sale' ? 'Pending Credit' : 'Paid',
      customerId,
      customerName: customer ? customer.name : 'Walk-In Customer',
      cashierId: currentUser.id,
      cashierName: currentUser.name,
      branch: currentUser.branch,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      synced: isOnline,
      creditDueDate: paymentMethod === 'Credit Sale' ? new Date(Date.now() + 30*24*60*60*1000).toISOString().substring(0, 10) : undefined,
      creditBalance: paymentMethod === 'Credit Sale' ? total : undefined
    };

    // Deduct stock
    cart.forEach(item => {
      updateProductStock(item.product.id, item.variant.sku, -item.quantity);
    });

    setTransactions(prev => [newTx, ...prev]);

    if (!isOnline) {
      setSyncQueueCount(prev => prev + 1);
    }

    if (customerId && customer) {
      setCustomers(prev => prev.map(c => {
        if (c.id !== customerId) return c;
        return {
          ...c,
          totalSpent: c.totalSpent + total,
          creditBalance: paymentMethod === 'Credit Sale' ? c.creditBalance + total : c.creditBalance,
          lastVisit: new Date().toISOString().substring(0, 10)
        };
      }));
    }

    addAuditLog('POS_SALE', `Processed transaction ${newTx.receiptNumber} for ${total} MAD via ${paymentMethod}`, 'info');
    clearCart();
    return newTx;
  };

  const addCustomer = (cust: Omit<Customer, 'id' | 'totalSpent' | 'creditBalance' | 'lastVisit'>) => {
    const newC: Customer = {
      id: 'c-' + Date.now(),
      ...cust,
      totalSpent: 0,
      creditBalance: 0,
      lastVisit: new Date().toISOString().substring(0, 10)
    };
    setCustomers(prev => [newC, ...prev]);
    addAuditLog('CUSTOMER_REGISTER', `Registered new customer: ${cust.name}`, 'info');
  };

  const addExpense = (exp: Omit<Expense, 'id'>) => {
    const newE: Expense = {
      id: 'exp-' + Date.now(),
      ...exp
    };
    setExpenses(prev => [newE, ...prev]);
    addAuditLog('FINANCE_EXPENSE', `Recorded expense: ${exp.title} (${exp.amount} MAD)`, 'warning');
  };

  const updateEmployeeAttendance = (empId: string, status: Employee['attendanceStatus']) => {
    setEmployees(prev => prev.map(e => {
      if (e.id !== empId) return e;
      return {
        ...e,
        attendanceStatus: status,
        lastClockIn: status === 'Present' ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : e.lastClockIn
      };
    }));
    addAuditLog('HR_ATTENDANCE', `Updated employee ${empId} attendance to ${status}`, 'info');
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      users,
      isOnline,
      toggleOnlineStatus,
      syncQueueCount,
      syncData,
      products,
      addProduct,
      updateProductStock,
      cart,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      completeTransaction,
      employees,
      customers,
      orders,
      transactions,
      expenses,
      auditLogs,
      campaigns,
      addCustomer,
      addExpense,
      addAuditLog,
      updateEmployeeAttendance,
      activeTab,
      setActiveTab,
      platformMode,
      setPlatformMode,
      brandTheme,
      setBrandTheme
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
