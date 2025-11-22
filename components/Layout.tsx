import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Settings, Menu, X, 
  Server, Box, Send, UserPlus, CreditCard, FileText, 
  DollarSign, Wrench, FileJson, Network, Ticket, ChevronDown, ChevronRight, LogOut,
  Map as MapIcon, Layers, TrendingUp, TrendingDown, Calculator, Globe, Smartphone,
  Archive, Upload, Download, RotateCcw, Shield, MessageSquare, List
} from 'lucide-react';

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  path?: string;
  subItems?: { label: string; path: string }[];
  isActive: boolean;
  isExpanded: boolean;
  onToggle: () => void;
  onCloseMobile: () => void;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ 
  icon: Icon, label, path, subItems, isActive, isExpanded, onToggle, onCloseMobile 
}) => {
  const hasSubItems = subItems && subItems.length > 0;

  return (
    <div className="mb-1">
      <div 
        onClick={() => {
          if (hasSubItems) {
            onToggle();
          } else if (path) {
            onCloseMobile();
          }
        }}
        className={`flex items-center justify-between px-4 py-3 rounded-lg transition-colors cursor-pointer select-none
          ${isActive ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
        `}
      >
        {path && !hasSubItems ? (
          <Link to={path} className="flex items-center space-x-3 flex-1">
            <Icon className="w-5 h-5" />
            <span className="font-medium text-sm">{label}</span>
          </Link>
        ) : (
          <div className="flex items-center space-x-3 flex-1">
            <Icon className="w-5 h-5" />
            <span className="font-medium text-sm">{label}</span>
          </div>
        )}
        
        {hasSubItems && (
          <div className="text-slate-500">
            {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </div>
        )}
      </div>

      {hasSubItems && isExpanded && (
        <div className="ml-12 mt-1 space-y-1 border-l border-slate-700 pl-2">
          {subItems.map((sub) => (
            <Link
              key={sub.path}
              to={sub.path}
              onClick={onCloseMobile}
              className="block py-2 px-2 text-sm text-slate-400 hover:text-white transition-colors rounded hover:bg-slate-800"
            >
              {sub.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const location = useLocation();

  const toggleMenu = (label: string) => {
    setExpandedMenu(expandedMenu === label ? null : label);
  };

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { 
      icon: Settings, 
      label: 'Pengaturan', 
      subItems: [
        { label: 'Pengaturan Umum', path: '/settings/general' },
        { label: 'Lokalisasi', path: '/settings/localisation' },
        { label: 'Manajemen User', path: '/settings/users' },
        { label: 'API Setting', path: '/settings/api' },
        { label: 'Template Voucher', path: '/settings/voucher-template' },
        { label: 'Domain Hotspot', path: '/settings/hotspot-domain' },
        { label: 'Setting Email', path: '/settings/email' },
        { label: 'Setting SMS', path: '/settings/sms' },
        { label: 'Payment Gateway', path: '/settings/payment' },
        { label: 'Logo Invoice', path: '/settings/invoice-logo' },
        { label: 'Info Lisensi', path: '/settings/license' },
        // Keeping previously requested items that are still useful
        { label: 'Whatsapp API', path: '/settings/whatsapp' },
        { label: 'Google Map API', path: '/settings/gmap' },
        { label: 'Called Station', path: '/settings/called-station' },
      ]
    },
    { icon: Server, label: 'Router [NAS]', path: '/mikrotik' },
    { 
      icon: Box, 
      label: 'Data ODP | POP',
      subItems: [
        { label: 'Kelola ODP | POP', path: '/odp/manage' },
        { label: 'Lihat Peta', path: '/odp/map' },
      ]
    },
    { 
      icon: Send, 
      label: 'Profil Paket',
      subItems: [
        { label: 'Bandwidth Management', path: '/packages/bandwidth' },
        { label: 'Grup Profil', path: '/packages/groups' },
        { label: 'Profil Hotspot', path: '/packages/hotspot' },
        { label: 'Profil PPP', path: '/packages/ppp' },
      ]
    },
    { 
      icon: UserPlus, 
      label: 'List Pelanggan',
      subItems: [
        { label: 'User Hotspot', path: '/customers/hotspot' },
        { label: 'User PPP', path: '/customers' },
        { label: 'Peta Pelanggan', path: '/customers/map' },
      ]
    },
    { 
      icon: FileText, 
      label: 'Data Tagihan',
      subItems: [
        { label: 'Semua Tagihan', path: '/billing' },
        { label: 'Tagihan Periode', path: '/billing/period' },
      ]
    },
    { 
      icon: DollarSign, 
      label: 'Data Keuangan',
      subItems: [
        { label: 'Income Harian', path: '/finance/daily' },
        { label: 'Topup Reseller', path: '/finance/topup' },
        { label: 'Income Periode', path: '/finance/period' },
        { label: 'Pengeluaran', path: '/finance/expenses' },
        { label: 'Laba Rugi', path: '/finance/pnl' },
        { label: 'Hitung BHP / USO', path: '/finance/bhp' },
      ]
    },
    {
      icon: CreditCard,
      label: 'Payment Methods',
      subItems: [
        { label: 'Online Payment', path: '/payment/online' },
        { label: 'XENDIT', path: '/payment/xendit' },
        { label: 'Virtual Account', path: '/payment/va' },
      ]
    },
    { 
      icon: CreditCard, 
      label: 'Kartu Voucher', // Kept from previous structure as it exists in UI
      subItems: [
        { label: 'Voucher Hotspot', path: '/vouchers' },
        { label: 'Voucher PPP', path: '/vouchers/ppp' },
      ]
    },
    { 
      icon: Ticket, 
      label: 'Tiket Laporan',
      subItems: [
        { label: 'Semua Tiket', path: '/tickets' },
        { label: 'Tiket Aktif', path: '/tickets/active' },
        { label: 'Tiket Ditutup', path: '/tickets/closed' },
      ]
    },
    { 
      icon: Wrench, 
      label: 'Tool Sistem',
      subItems: [
        { label: 'Cek Pemakaian', path: '/tools/usage' },
        { label: 'Import User', path: '/tools/import' },
        { label: 'Ekspor User', path: '/tools/export-user' },
        { label: 'Ekspor Transaksi', path: '/tools/export-trans' },
        { label: 'Backup Restore DB', path: '/tools/backup' },
        { label: 'Reset Laporan', path: '/tools/reset-report' },
        { label: 'Reset Database', path: '/tools/reset-db' },
      ]
    },
    { 
      icon: FileJson, 
      label: 'Log Aplikasi', 
      subItems: [
        { label: 'Log Login', path: '/logs/login' },
        { label: 'Log Aktivitas', path: '/logs/activity' },
        { label: 'Log BG Process', path: '/logs/bg-process' },
        { label: 'Log Auth Radius', path: '/logs/radius' },
        { label: 'Log WA Blast', path: '/logs/wa' },
        { label: 'List Neighbor', path: '/neighbor' },
      ]
    },
  ];

  const isPortal = location.pathname.startsWith('/portal');
  if (isPortal) return <div className="min-h-screen bg-slate-50">{children}</div>;

  return (
    <div className="flex h-screen overflow-hidden bg-slate-100 font-sans">
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 shadow-xl flex flex-col`}>
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-900">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white overflow-hidden">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" alt="User" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">mixradius</p>
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider">Logged In</p>
              </div>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="md:hidden text-slate-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          Navigation Utama
        </div>

        <nav className="flex-1 overflow-y-auto px-3 pb-4 custom-scrollbar">
          {navItems.map((item) => (
            <SidebarItem
              key={item.label}
              icon={item.icon}
              label={item.label}
              path={item.path}
              subItems={item.subItems}
              isActive={location.pathname === item.path || (item.subItems && item.subItems.some(sub => location.pathname === sub.path))}
              isExpanded={expandedMenu === item.label}
              onToggle={() => toggleMenu(item.label)}
              onCloseMobile={() => setSidebarOpen(false)}
            />
          ))}
        </nav>
        
        <div className="p-4 border-t border-slate-800 bg-slate-900">
           <button className="flex items-center gap-2 text-rose-400 hover:text-rose-300 text-sm font-medium w-full px-4 py-2 rounded hover:bg-slate-800 transition-colors">
              <LogOut className="w-4 h-4" />
              <span>Keluar Sistem</span>
           </button>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm z-10 h-16 flex items-center justify-between px-6 md:hidden">
           <button onClick={() => setSidebarOpen(true)} className="text-slate-600">
            <Menu className="w-6 h-6" />
          </button>
          <span className="font-bold text-slate-800">ISP Nexus Manager</span>
        </header>

        <main className="flex-1 overflow-y-auto bg-slate-100">
          {children}
        </main>
      </div>
    </div>
  );
};