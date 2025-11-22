import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Customers } from './pages/Customers';
import { Billing } from './pages/Billing';
import { Mikrotik } from './pages/Mikrotik';
import { Vouchers } from './pages/Vouchers';
import { Portal } from './pages/Portal';
import { Packages } from './pages/Packages';

// Settings Pages
import { GeneralSettings } from './pages/settings/GeneralSettings';
import { UserManagement } from './pages/settings/UserManagement';
import { WhatsappSettings } from './pages/settings/Whatsapp';
import { PaymentGateway } from './pages/settings/PaymentGateway';
import { LicenseInfo } from './pages/settings/LicenseInfo';
import { 
  Localization, InvoiceLogo, EmailSettings, SmsSettings, 
  GoogleMapSettings, VoucherTemplate, HotspotDomain, 
  CalledStation, ApiSettings 
} from './pages/settings/CommonSettings';

// Placeholder for new pages
const PlaceholderPage: React.FC<{ title: string }> = ({ title }) => (
  <div className="p-6">
    <h1 className="text-2xl font-bold text-slate-900 mb-4">{title}</h1>
    <div className="bg-white p-12 rounded-xl shadow-sm border border-slate-100 text-center flex flex-col items-center justify-center">
      <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-slate-400 text-2xl font-bold">
        !
      </div>
      <h2 className="text-lg font-bold text-slate-700">Module Under Development</h2>
      <p className="text-slate-500 mt-2">The {title} module is currently being built.</p>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <DataProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            
            {/* Customer Management */}
            <Route path="/customers" element={<Customers />} />
            <Route path="/customers/hotspot" element={<Customers />} />
            <Route path="/customers/map" element={<PlaceholderPage title="Peta Pelanggan" />} />
            
            {/* Package Management Routes */}
            <Route path="/packages/bandwidth" element={<Packages view="bandwidth" />} />
            <Route path="/packages/hotspot" element={<Packages view="hotspot" />} />
            <Route path="/packages/ppp" element={<Packages view="ppp" />} />
            <Route path="/packages/groups" element={<PlaceholderPage title="Grup Profil" />} />
            
            {/* ODP/POP */}
            <Route path="/odp/manage" element={<PlaceholderPage title="Kelola ODP | POP" />} />
            <Route path="/odp/map" element={<PlaceholderPage title="Peta ODP | POP" />} />

            {/* Settings */}
            <Route path="/settings/general" element={<GeneralSettings />} />
            <Route path="/settings/localisation" element={<Localization />} />
            <Route path="/settings/users" element={<UserManagement />} />
            <Route path="/settings/invoice-logo" element={<InvoiceLogo />} />
            <Route path="/settings/whatsapp" element={<WhatsappSettings />} />
            <Route path="/settings/email" element={<EmailSettings />} />
            <Route path="/settings/sms" element={<SmsSettings />} />
            <Route path="/settings/gmap" element={<GoogleMapSettings />} />
            <Route path="/settings/payment" element={<PaymentGateway />} />
            <Route path="/settings/voucher-template" element={<VoucherTemplate />} />
            <Route path="/settings/hotspot-domain" element={<HotspotDomain />} />
            <Route path="/settings/called-station" element={<CalledStation />} />
            <Route path="/settings/api" element={<ApiSettings />} />
            <Route path="/settings/license" element={<LicenseInfo />} />
            
            {/* Billing */}
            <Route path="/billing" element={<Billing />} />
            <Route path="/billing/period" element={<PlaceholderPage title="Tagihan Periode" />} />
            
            {/* Finance */}
            <Route path="/finance/daily" element={<PlaceholderPage title="Income Harian" />} />
            <Route path="/finance/topup" element={<PlaceholderPage title="Topup Reseller" />} />
            <Route path="/finance/period" element={<PlaceholderPage title="Income Periode" />} />
            <Route path="/finance/expenses" element={<PlaceholderPage title="Pengeluaran" />} />
            <Route path="/finance/pnl" element={<PlaceholderPage title="Laba Rugi" />} />
            <Route path="/finance/bhp" element={<PlaceholderPage title="Hitung BHP / USO" />} />
            
            {/* Payment Methods */}
            <Route path="/payment/online" element={<PlaceholderPage title="Online Payment" />} />
            <Route path="/payment/xendit" element={<PlaceholderPage title="XENDIT Integration" />} />
            <Route path="/payment/va" element={<PlaceholderPage title="Virtual Account" />} />
            
            {/* Tickets */}
            <Route path="/tickets" element={<PlaceholderPage title="Semua Tiket" />} />
            <Route path="/tickets/active" element={<PlaceholderPage title="Tiket Aktif" />} />
            <Route path="/tickets/closed" element={<PlaceholderPage title="Tiket Ditutup" />} />
            
            {/* Tools */}
            <Route path="/tools/usage" element={<PlaceholderPage title="Cek Pemakaian" />} />
            <Route path="/tools/import" element={<PlaceholderPage title="Import User" />} />
            <Route path="/tools/export-user" element={<PlaceholderPage title="Ekspor User" />} />
            <Route path="/tools/export-trans" element={<PlaceholderPage title="Ekspor Transaksi" />} />
            <Route path="/tools/backup" element={<PlaceholderPage title="Backup Restore DB" />} />
            <Route path="/tools/reset-report" element={<PlaceholderPage title="Reset Laporan" />} />
            <Route path="/tools/reset-db" element={<PlaceholderPage title="Reset Database" />} />

            {/* Logs */}
            <Route path="/logs/login" element={<PlaceholderPage title="Log Login" />} />
            <Route path="/logs/activity" element={<PlaceholderPage title="Log Aktivitas" />} />
            <Route path="/logs/bg-process" element={<PlaceholderPage title="Log Background Process" />} />
            <Route path="/logs/radius" element={<PlaceholderPage title="Log Auth Radius" />} />
            <Route path="/logs/wa" element={<PlaceholderPage title="Log WA Blast" />} />
            <Route path="/neighbor" element={<PlaceholderPage title="List Neighbor" />} />
            
            <Route path="/mikrotik" element={<Mikrotik />} />
            <Route path="/vouchers" element={<Vouchers />} />
            <Route path="/vouchers/ppp" element={<PlaceholderPage title="Voucher PPP" />} />
            <Route path="/portal" element={<Portal />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </Router>
    </DataProvider>
  );
};

export default App;