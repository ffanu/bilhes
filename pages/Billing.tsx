import React from 'react';
import { useData } from '../context/DataContext';
import { InvoiceStatus } from '../types';
import { DollarSign, CheckCircle, Clock, XCircle, RefreshCcw } from 'lucide-react';

export const Billing: React.FC = () => {
  const { invoices, generateBilling, createPayment } = useData();

  const getStatusBadge = (status: InvoiceStatus) => {
    const styles = {
      [InvoiceStatus.PAID]: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      [InvoiceStatus.PENDING]: 'bg-amber-100 text-amber-700 border-amber-200',
      [InvoiceStatus.OVERDUE]: 'bg-rose-100 text-rose-700 border-rose-200',
      [InvoiceStatus.CANCELLED]: 'bg-slate-100 text-slate-700 border-slate-200',
    };
    return `px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Billing & Invoices</h1>
          <p className="text-slate-500">Track payments and generate monthly bills.</p>
        </div>
        <button 
          onClick={generateBilling}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm transition-colors"
        >
          <RefreshCcw className="w-4 h-4" />
          Generate Monthly Invoices
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Invoice ID</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Customer</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Issue Date</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Status</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">{inv.id}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{inv.customerName}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{inv.issuedDate}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900">Rp {inv.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={getStatusBadge(inv.status)}>{inv.status}</span>
                  </td>
                  <td className="px-6 py-4">
                    {inv.status !== InvoiceStatus.PAID && (
                      <button 
                        onClick={() => createPayment(inv.id)}
                        className="text-blue-600 hover:text-blue-800 text-xs font-medium border border-blue-200 bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition-colors"
                      >
                        Mark Paid
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};