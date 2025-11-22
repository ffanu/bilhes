
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Customer, Invoice, Package, RouterDevice, Voucher, InvoiceStatus, CustomerStatus, SystemUser } from '../types';
import { MOCK_CUSTOMERS, MOCK_INVOICES, MOCK_PACKAGES, MOCK_ROUTERS, MOCK_VOUCHERS, MOCK_SYSTEM_USERS } from '../services/mockData';

interface DataContextType {
  customers: Customer[];
  invoices: Invoice[];
  packages: Package[];
  routers: RouterDevice[];
  vouchers: Voucher[];
  systemUsers: SystemUser[];
  addCustomer: (customer: Customer) => void;
  updateCustomerStatus: (id: string, status: CustomerStatus) => void;
  deletePackage: (id: string) => void;
  updatePackage: (pkg: Package) => void;
  generateBilling: () => void;
  createPayment: (invoiceId: string) => void;
  generateVouchers: (qty: number, packageId: string) => void;
  syncMikrotik: () => Promise<void>;
  deleteSystemUser: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [customers, setCustomers] = useState<Customer[]>(MOCK_CUSTOMERS);
  const [invoices, setInvoices] = useState<Invoice[]>(MOCK_INVOICES);
  const [packages, setPackages] = useState<Package[]>(MOCK_PACKAGES);
  const [routers, setRouters] = useState<RouterDevice[]>(MOCK_ROUTERS);
  const [vouchers, setVouchers] = useState<Voucher[]>(MOCK_VOUCHERS);
  const [systemUsers, setSystemUsers] = useState<SystemUser[]>(MOCK_SYSTEM_USERS);

  // Simulate live router stats
  useEffect(() => {
    const interval = setInterval(() => {
      setRouters(prev => prev.map(r => ({
        ...r,
        cpuLoad: Math.max(0, Math.min(100, r.cpuLoad + (Math.random() * 10 - 5))),
        memoryUsage: Math.max(0, Math.min(100, r.memoryUsage + (Math.random() * 5 - 2.5))),
        activeConnections: Math.max(0, Math.round(r.activeConnections + (Math.random() * 10 - 5)))
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const addCustomer = (customer: Customer) => {
    setCustomers([...customers, customer]);
  };

  const updateCustomerStatus = (id: string, status: CustomerStatus) => {
    setCustomers(customers.map(c => c.id === id ? { ...c, status } : c));
  };

  const deletePackage = (id: string) => {
    setPackages(packages.filter(p => p.id !== id));
  };

  const updatePackage = (updatedPackage: Package) => {
    setPackages(packages.map(p => p.id === updatedPackage.id ? updatedPackage : p));
  };

  const generateBilling = () => {
    const newInvoices: Invoice[] = customers
      .filter(c => c.status === CustomerStatus.ACTIVE)
      .map(c => {
        const pkg = packages.find(p => p.id === c.packageId);
        return {
          id: `INV-${Date.now()}-${c.id.slice(-3)}`,
          customerId: c.id,
          customerName: c.fullName,
          amount: pkg ? pkg.price : 0,
          status: InvoiceStatus.PENDING,
          dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          issuedDate: new Date().toISOString().split('T')[0],
          items: [{ description: `Monthly Subscription - ${pkg?.name}`, amount: pkg ? pkg.price : 0 }]
        };
      });
    setInvoices([...newInvoices, ...invoices]);
  };

  const createPayment = (invoiceId: string) => {
    setInvoices(invoices.map(inv => inv.id === invoiceId ? { ...inv, status: InvoiceStatus.PAID } : inv));
  };

  const generateVouchers = (qty: number, packageId: string) => {
    const newVouchers: Voucher[] = Array.from({ length: qty }).map((_, i) => ({
      id: `V-${Date.now()}-${i}`,
      code: `WIFI-${Math.floor(1000 + Math.random() * 9000)}`,
      durationHours: 24,
      isUsed: false,
      generatedAt: new Date().toISOString(),
      packageId
    }));
    setVouchers([...newVouchers, ...vouchers]);
  };

  const syncMikrotik = async () => {
    // Mock API delay
    return new Promise(resolve => setTimeout(resolve, 1500));
  };

  const deleteSystemUser = (id: string) => {
    setSystemUsers(systemUsers.filter(u => u.id !== id));
  };

  return (
    <DataContext.Provider value={{ 
      customers, invoices, packages, routers, vouchers, systemUsers,
      addCustomer, updateCustomerStatus, deletePackage, updatePackage, generateBilling, createPayment, generateVouchers, syncMikrotik, deleteSystemUser
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error("useData must be used within DataProvider");
  return context;
};
