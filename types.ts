
// Enums
export enum CustomerStatus {
  ACTIVE = 'Active',
  SUSPENDED = 'Suspended',
  TERMINATED = 'Terminated',
  TRIAL = 'Trial'
}

export enum InvoiceStatus {
  PENDING = 'Pending',
  PAID = 'Paid',
  OVERDUE = 'Overdue',
  CANCELLED = 'Cancelled'
}

export enum PackageType {
  SPEED_BASED = 'Speed Based',
  QUOTA_BASED = 'Quota Based',
  UNLIMITED = 'Unlimited'
}

// Interfaces
export interface Package {
  id: string;
  name: string;
  price: number;
  speedUp: number; // Mbps
  speedDown: number; // Mbps
  type: PackageType;
  description: string;
}

export interface Customer {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  username: string;
  status: CustomerStatus;
  packageId: string;
  joinDate: string;
  balance: number;
  lastLogin?: string;
  deviceCount: number;
}

export interface Invoice {
  id: string;
  customerId: string;
  customerName: string;
  amount: number;
  status: InvoiceStatus;
  dueDate: string;
  issuedDate: string;
  items: { description: string; amount: number }[];
}

export interface RouterDevice {
  id: string;
  name: string;
  ipAddress: string;
  status: 'Online' | 'Offline';
  cpuLoad: number;
  memoryUsage: number;
  activeConnections: number;
  uptime: string;
}

export interface Voucher {
  id: string;
  code: string;
  durationHours: number;
  isUsed: boolean;
  generatedAt: string;
  packageId: string;
}

export interface StatMetric {
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
}

export interface SystemUser {
  id: string;
  username: string;
  status: 'Active' | 'Inactive';
  role: string;
  permissions: string;
  phone: string;
  lastLogin: string;
  note?: string;
}
