"use client";

import React, { useState, useEffect } from 'react';
import api from '@/services/api';
import { CreditCard, FileText, DollarSign, Download } from 'lucide-react';

export default function FinanceDashboard() {
  const [invoices, setInvoices] = useState<any[]>([]);
  const [summary, setSummary] = useState({ totalRevenue: 0, pendingInvoices: 0 });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const invRes = await api.get('/payments/invoices');
        setInvoices(invRes.data);
        
        const revenue = invoices.reduce((sum, inv) => sum + (inv.status === 'paid' ? inv.amount : 0), 0);
        const pending = invoices.filter(inv => inv.status === 'unpaid').length;
        setSummary({ totalRevenue: revenue, pendingInvoices: pending });
      } catch (err) {
        console.error('Finance fetch error:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  if (isLoading) return <div className="text-center py-12">Loading financial data...</div>;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-xl"><DollarSign size={24} /></div>
          <div>
            <p className="text-sm text-gray-500">Total Revenue</p>
            <p className="text-2xl font-bold">Rp {summary.totalRevenue.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-100 text-amber-600 rounded-xl"><FileText size={24} /></div>
          <div>
            <p className="text-sm text-gray-500">Pending Invoices</p>
            <p className="text-2xl font-bold">{summary.pendingInvoices}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <CreditCard size={20} /> Invoice Management
          </h3>
          <button className="text-xs bg-primary text-white px-3 py-1 rounded-lg font-bold hover:bg-primary-dark transition flex items-center gap-1">
            <Download size={14} /> Export Report
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase font-bold">
              <tr>
                <th className="px-6 py-3">Invoice ID</th>
                <th className="px-6 py-3">Participant</th>
                <th className="px-6 py-3">Amount</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {invoices.map(inv => (
                <tr key={inv.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-medium">#INV-{inv.id}</td>
                  <td className="px-6 py-4 text-sm">{inv.participant_name}</td>
                  <td className="px-6 py-4 font-medium">Rp {inv.amount.toLocaleString()}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${inv.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-primary text-sm font-bold hover:underline">Detail</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
