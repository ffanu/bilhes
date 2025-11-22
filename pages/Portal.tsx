import React from 'react';
import { useData } from '../context/DataContext';
import { Link } from 'react-router-dom';
import { Wifi, Smartphone, Clock, CreditCard, Download, ShieldCheck, LogOut } from 'lucide-react';

export const Portal: React.FC = () => {
  // Simulating a logged in user (Customer 001)
  const { customers, invoices, packages } = useData();
  const user = customers[0]; 
  const currentPackage = packages.find(p => p.id === user.packageId);
  const userInvoices = invoices.filter(inv => inv.customerId === user.id);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Portal Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Wifi className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-900">MyISP Portal</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium text-slate-900">{user.fullName}</p>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
            <Link to="/" className="p-2 text-slate-400 hover:text-rose-500">
              <LogOut className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Status Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-6 sm:p-8 text-white shadow-lg">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <p className="text-blue-100 font-medium mb-1">Current Plan</p>
              <h1 className="text-3xl font-bold">{currentPackage?.name}</h1>
              <p className="text-blue-200 mt-2 flex items-center gap-2">
                <Wifi className="w-4 h-4" />
                {currentPackage?.speedDown} Mbps Download / {currentPackage?.speedUp} Mbps Upload
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
              <p className="text-sm text-blue-100">Current Bill Status</p>
              <div className="flex items-center gap-2 mt-1">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span className="text-xl font-bold">Active</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Usage Stats */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-500" />
              Uptime & Usage
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-500">Quota Usage</span>
                  <span className="font-bold text-slate-700">Unlimited</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full">
                  <div className="bg-emerald-500 h-2 rounded-full w-3/4"></div>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">Connected Devices</p>
                    <p className="text-xs text-slate-500">{user.deviceCount} devices active</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Invoices */}
          <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-blue-500" />
              Billing History
            </h3>
            <div className="space-y-3">
              {userInvoices.map(inv => (
                <div key={inv.id} className="flex items-center justify-between p-3 border border-slate-100 rounded-lg hover:bg-slate-50 transition-colors">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-slate-900">{inv.issuedDate}</span>
                    <span className="text-xs text-slate-500">{inv.id}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-slate-700">Rp {inv.amount.toLocaleString()}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${inv.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {inv.status}
                    </span>
                    <button className="text-slate-400 hover:text-blue-600">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-900 mb-4">Quick Payment</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {['BCA', 'Mandiri', 'GoPay', 'OVO'].map(method => (
              <button key={method} className="border border-slate-200 rounded-lg p-4 flex items-center justify-center hover:border-blue-500 hover:bg-blue-50 transition-all">
                <span className="font-bold text-slate-600">{method}</span>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};