import React from 'react';
import { Save, Globe, Mail, MessageSquare, Map, Image, Ticket, Radio, Server, Code } from 'lucide-react';

// --- Shared Components ---
const SettingSection = ({ title, icon: Icon, children }: { title: string, icon: any, children?: React.ReactNode }) => (
  <div className="p-6 space-y-6">
    <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-4 border-b border-slate-100 bg-slate-50 text-slate-700 font-bold flex items-center gap-2">
        <Icon className="w-4 h-4" /> Konfigurasi {title}
      </div>
      <div className="p-6 space-y-6">
        {children}
        <div className="pt-4 border-t border-slate-100">
           <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2">
              <Save className="w-4 h-4" /> Simpan
           </button>
        </div>
      </div>
    </div>
  </div>
);

// 2. Lokalisasi
export const Localization = () => (
  <SettingSection title="Lokalisasi" icon={Globe}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
       <div>
          <label className="block text-sm font-medium mb-1">Bahasa Sistem</label>
          <select className="w-full border rounded-lg px-3 py-2">
            <option value="id">Bahasa Indonesia</option>
            <option value="en">English (US)</option>
          </select>
       </div>
       <div>
          <label className="block text-sm font-medium mb-1">Format Mata Uang</label>
          <select className="w-full border rounded-lg px-3 py-2">
            <option>Rp 100.000 (Titik sebagai pemisah ribuan)</option>
            <option>Rp 100,000 (Koma sebagai pemisah ribuan)</option>
          </select>
       </div>
       <div>
          <label className="block text-sm font-medium mb-1">Format Tanggal</label>
          <select className="w-full border rounded-lg px-3 py-2">
            <option>dd/mm/yyyy (31/12/2023)</option>
            <option>yyyy-mm-dd (2023-12-31)</option>
          </select>
       </div>
    </div>
  </SettingSection>
);

// 4. Logo Invoice
export const InvoiceLogo = () => (
  <SettingSection title="Logo Invoice" icon={Image}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center bg-slate-50 hover:bg-slate-100 cursor-pointer">
         <Image className="w-12 h-12 text-slate-400 mx-auto mb-2" />
         <p className="text-sm text-slate-600">Klik untuk upload logo baru (PNG/JPG)</p>
         <p className="text-xs text-slate-400">Max size 2MB</p>
      </div>
      <div className="space-y-4">
         <label className="block text-sm font-medium">Posisi Logo</label>
         <div className="flex gap-4">
            {['Kiri', 'Tengah', 'Kanan'].map(p => (
               <label key={p} className="flex items-center gap-2 cursor-pointer border p-2 rounded hover:bg-slate-50 flex-1">
                 <input type="radio" name="pos" /> <span className="text-sm">{p}</span>
               </label>
            ))}
         </div>
         <label className="flex items-center gap-2 mt-4 cursor-pointer">
            <input type="checkbox" className="rounded" />
            <span className="text-sm">Tampilkan Watermark LUNAS pada invoice terbayar</span>
         </label>
      </div>
    </div>
  </SettingSection>
);

// 6. Email Settings
export const EmailSettings = () => (
  <SettingSection title="Email SMTP" icon={Mail}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
       <div>
          <label className="block text-sm font-medium mb-1">SMTP Host</label>
          <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="smtp.gmail.com" />
       </div>
       <div>
          <label className="block text-sm font-medium mb-1">SMTP Port</label>
          <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="587" />
       </div>
       <div>
          <label className="block text-sm font-medium mb-1">Username / Email</label>
          <input type="text" className="w-full border rounded-lg px-3 py-2" />
       </div>
       <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input type="password" className="w-full border rounded-lg px-3 py-2" />
       </div>
       <div className="col-span-2">
          <label className="flex items-center gap-2">
             <input type="checkbox" defaultChecked /> Use TLS/SSL
          </label>
       </div>
       <div className="col-span-2 pt-4 border-t border-slate-100">
          <label className="block text-sm font-bold mb-2">Template: Invoice Baru</label>
          <textarea className="w-full border rounded-lg px-3 py-2 h-20 text-sm" defaultValue="Halo {name}, invoice baru #{invoice} telah terbit. Total: {amount}." />
       </div>
    </div>
  </SettingSection>
);

// 7. SMS Settings
export const SmsSettings = () => (
  <SettingSection title="SMS Gateway" icon={MessageSquare}>
     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="col-span-2">
           <label className="block text-sm font-medium mb-1">API URL (GET/POST)</label>
           <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="https://sms-provider.com/send?key=..." />
        </div>
        <div className="col-span-2">
           <label className="block text-sm font-bold mb-2">Template SMS Tagihan</label>
           <textarea className="w-full border rounded-lg px-3 py-2 h-20 text-sm" defaultValue="Yth {name}, tagihan internet {month} sebesar {amount} sdh terbit. Mohon segera dibayar." />
           <p className="text-xs text-slate-500 mt-1">Max 160 karakter per SMS.</p>
        </div>
     </div>
  </SettingSection>
);

// 8. Google Maps
export const GoogleMapSettings = () => (
  <SettingSection title="Google Map API" icon={Map}>
      <div>
         <label className="block text-sm font-medium mb-1">Google Maps JavaScript API Key</label>
         <input type="text" className="w-full border rounded-lg px-3 py-2 font-mono" placeholder="AIzaSy..." />
         <p className="text-xs text-slate-500 mt-1">Digunakan untuk fitur mapping ODP, lokasi pelanggan, dan coverage area.</p>
      </div>
      <div>
         <label className="block text-sm font-medium mb-1">Default Map View</label>
         <select className="w-full border rounded-lg px-3 py-2">
            <option>Roadmap</option>
            <option>Satellite</option>
            <option>Hybrid</option>
         </select>
      </div>
  </SettingSection>
);

// 10. Voucher Template
export const VoucherTemplate = () => (
  <SettingSection title="Template Voucher" icon={Ticket}>
     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
           <label className="block text-sm font-medium mb-1">Ukuran Kertas</label>
           <select className="w-full border rounded-lg px-3 py-2">
              <option>A4 (Thermal Printer)</option>
              <option>58mm (Thermal Printer)</option>
              <option>80mm (Thermal Printer)</option>
           </select>
        </div>
        <div>
            <label className="block text-sm font-medium mb-1">Prefix Kode Voucher</label>
            <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="WIFI-" />
        </div>
        <div className="col-span-2">
           <label className="flex items-center gap-2">
              <input type="checkbox" defaultChecked /> Tampilkan QR Code Login Otomatis
           </label>
        </div>
     </div>
  </SettingSection>
);

// 11. Domain Hotspot
export const HotspotDomain = () => (
  <SettingSection title="Domain Hotspot" icon={Globe}>
     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
           <label className="block text-sm font-medium mb-1">DNS Name / Domain</label>
           <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="login.wifi.net" />
           <p className="text-xs text-slate-500 mt-1">Harus sama dengan konfigurasi di Mikrotik Hotspot Profile.</p>
        </div>
        <div className="flex items-center pt-6">
           <label className="flex items-center gap-2">
              <input type="checkbox" /> Paksa redirect HTTPS (SSL)
           </label>
        </div>
     </div>
  </SettingSection>
);

// 12. Called Station
export const CalledStation = () => (
  <SettingSection title="Called Station ID" icon={Radio}>
     <p className="text-sm text-slate-600 mb-4">Konfigurasi pattern untuk mengenali request RADIUS dari berbagai NAS/Router.</p>
     <div>
        <label className="block text-sm font-medium mb-1">Pattern Prefix</label>
        <input type="text" className="w-full border rounded-lg px-3 py-2 font-mono" placeholder="NAS-*" />
     </div>
     <div className="mt-4">
        <label className="flex items-center gap-2">
           <input type="checkbox" defaultChecked /> Auto-detect NAS ID dari incoming request
        </label>
     </div>
  </SettingSection>
);

// 13. API Settings
export const ApiSettings = () => (
  <SettingSection title="Setting API" icon={Code}>
      <div className="bg-slate-900 text-slate-300 p-4 rounded-lg font-mono text-sm mb-4">
          <p className="text-slate-500 mb-1">// Base URL</p>
          <p className="mb-4">https://api.isp-nexus.com/v1/</p>
          <p className="text-slate-500 mb-1">// Access Token (Secret)</p>
          <div className="flex justify-between items-center">
             <span>sk_live_51Nq...Xy9z</span>
             <button className="text-xs bg-slate-700 px-2 py-1 rounded">Regenerate</button>
          </div>
      </div>
      <div>
         <label className="block text-sm font-medium mb-1">Webhook URL (Callback)</label>
         <input type="text" className="w-full border rounded-lg px-3 py-2" placeholder="https://your-crm.com/webhook" />
         <p className="text-xs text-slate-500 mt-1">Menerima notifikasi realtime untuk pembayaran sukses dan registrasi user baru.</p>
      </div>
  </SettingSection>
);
