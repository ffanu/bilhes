
import { Customer, CustomerStatus, Invoice, InvoiceStatus, Package, PackageType, RouterDevice, Voucher, SystemUser } from '../types';

export const MOCK_PACKAGES: Package[] = [
  { id: 'PKG001', name: 'Home Basic', price: 150000, speedUp: 5, speedDown: 10, type: PackageType.SPEED_BASED, description: 'Ideal for small families' },
  { id: 'PKG002', name: 'Home Streamer', price: 250000, speedUp: 10, speedDown: 30, type: PackageType.UNLIMITED, description: 'HD Streaming optimized' },
  { id: 'PKG003', name: 'Gamer Pro', price: 450000, speedUp: 50, speedDown: 100, type: PackageType.UNLIMITED, description: 'Low latency gaming' },
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: 'CUST001', fullName: 'Ahmad Dani', email: 'ahmad@email.com', phone: '08123456789', address: 'Jl. Merdeka No. 1', username: 'ahmad123', status: CustomerStatus.ACTIVE, packageId: 'PKG002', joinDate: '2023-01-15', balance: 0, deviceCount: 3, lastLogin: '2023-10-25T10:30:00' },
  { id: 'CUST002', fullName: 'Siti Aminah', email: 'siti@email.com', phone: '08129876543', address: 'Jl. Sudirman No. 45', username: 'siti_net', status: CustomerStatus.SUSPENDED, packageId: 'PKG001', joinDate: '2023-03-10', balance: 150000, deviceCount: 1, lastLogin: '2023-10-20T09:15:00' },
  { id: 'CUST003', fullName: 'Budi Santoso', email: 'budi@email.com', phone: '08135555555', address: 'Komplek Baru Blok A', username: 'budigaming', status: CustomerStatus.ACTIVE, packageId: 'PKG003', joinDate: '2023-06-01', balance: 0, deviceCount: 5, lastLogin: '2023-10-26T08:00:00' },
];

export const MOCK_INVOICES: Invoice[] = [
  { id: 'INV-202310-001', customerId: 'CUST001', customerName: 'Ahmad Dani', amount: 250000, status: InvoiceStatus.PAID, dueDate: '2023-10-05', issuedDate: '2023-10-01', items: [{ description: 'Internet Subscription - Oct', amount: 250000 }] },
  { id: 'INV-202310-002', customerId: 'CUST002', customerName: 'Siti Aminah', amount: 150000, status: InvoiceStatus.OVERDUE, dueDate: '2023-10-05', issuedDate: '2023-10-01', items: [{ description: 'Internet Subscription - Oct', amount: 150000 }] },
  { id: 'INV-202310-003', customerId: 'CUST003', customerName: 'Budi Santoso', amount: 450000, status: InvoiceStatus.PENDING, dueDate: '2023-11-05', issuedDate: '2023-10-25', items: [{ description: 'Internet Subscription - Nov', amount: 450000 }] },
];

export const MOCK_ROUTERS: RouterDevice[] = [
  { id: 'RTR-01', name: 'Core Gateway', ipAddress: '192.168.1.1', status: 'Online', cpuLoad: 12, memoryUsage: 45, activeConnections: 124, uptime: '15d 4h 20m' },
  { id: 'RTR-02', name: 'Distribution South', ipAddress: '192.168.2.1', status: 'Online', cpuLoad: 8, memoryUsage: 30, activeConnections: 56, uptime: '5d 12h 10m' },
];

export const MOCK_VOUCHERS: Voucher[] = [
  { id: 'V001', code: 'WIFI-8832', durationHours: 24, isUsed: false, generatedAt: '2023-10-26', packageId: 'PKG001' },
  { id: 'V002', code: 'WIFI-9911', durationHours: 5, isUsed: true, generatedAt: '2023-10-25', packageId: 'PKG001' },
];

export const MOCK_SYSTEM_USERS: SystemUser[] = [
  { id: '1', username: 'mixradius', status: 'Active', role: 'Administrator', permissions: 'Full Access', phone: '6285771378237', lastLogin: '2025-11-23 03:30:31' },
  { id: '2', username: 'alfian', status: 'Active', role: 'Administrator', permissions: 'Full Access', phone: '6281385340093', lastLogin: '2025-11-21 00:08:09' },
  { id: '3', username: 'suliz', status: 'Active', role: 'Manager', permissions: 'Manager | Default', phone: '08857412500', lastLogin: '2025-11-16 17:44:47', note: 'yang bener om' },
  { id: '4', username: 'abdan', status: 'Active', role: 'Reseller / Operator', permissions: 'Izin Akses Khusus', phone: '62811386683', lastLogin: '2023-12-13 10:37:43', note: 'POP Pengasinan' },
  { id: '5', username: 'harmonikaid', status: 'Active', role: 'Manager', permissions: 'Izin Akses Khusus', phone: '6281385340093', lastLogin: '2024-11-09 11:23:31', note: 'POP Bombay' },
];
