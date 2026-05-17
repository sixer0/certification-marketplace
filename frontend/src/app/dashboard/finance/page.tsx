"use client";

import React, { useState, useEffect } from 'react';
import api from '@/services/api';
import { CreditCard, FileText, DollarSign, Download } from 'lucide-react';
import { Container } from '@/components/ui/layout/Container';
import { Card } from '@/components/ui/display/Card';
import { 
  Table, 
  TableHeader, 
  TableBody, 
  TableRow, 
  TableCell, 
  TableHead 
} from '@/components/ui/display/Table';
import { Badge } from '@/components/ui/display/Badge';
import { Button } from '@/components/ui/form/Button';
import { Toast } from '@/components/ui/feedback/Toast';

export default function FinanceDashboard() {
  const [invoices, setInvoices] = useState<any[]>([]);
  const [summary, setSummary] = useState({ 
    totalRevenue: 0, 
    pendingInvoices: 0, 
    averageOrderValue: 0 
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const invRes = await api.get('/payments/invoices');
        const data = invRes.data;
        setInvoices(data);
        
        const revenue = data.reduce((sum, inv) => sum + (inv.status === 'paid' ? inv.amount : 0), 0);
        const pending = data.filter(inv => inv.status === 'unpaid').length;
        const avgOrder = data.length > 0 ? revenue / data.filter(inv => inv.status === 'paid').length : 0;
        
        setSummary({ 
          totalRevenue: revenue, 
          pendingInvoices: pending, 
          averageOrderValue: avgOrder 
        });
      } catch (err) {
        console.error('Finance fetch error:', err);
        Toast.error('Failed to fetch financial data');
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', { 
      style: 'currency', 
      currency: 'IDR', 
      minimumFractionDigits: 0 
    }).format(value);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const handleDownloadInvoice = (invoiceId: string) => {
    // Simulate download
    Toast.info(`Downloading invoice #INV-${invoiceId}...`);
    setTimeout(() => {
      Toast.success(`Invoice #INV-${invoiceId} downloaded successfully`);
    }, 1500);
  };

  if (isLoading) {
    return (
      <Container>
        <div className="flex flex-col items-center justify-center py-20 text-slate-500">
          <div className="animate-spin mb-4">
            <DollarSign className="w-8 h-8 text-primary" />
          </div>
          <p className="font-medium">Loading financial data...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="space-y-8 py-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Finance Dashboard</h1>
          <p className="text-slate-500">Manage your revenue and track payments</p>
        </div>
        <Button variant="primary" className="flex items-center gap-2">
          <Download size={18} />
          Export Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card 
          variant="kpi" 
          label="Total Revenue" 
          value={formatCurrency(summary.totalRevenue)}
          className="border-l-4 border-l-status-success"
        />
        <Card 
          variant="kpi" 
          label="Pending Payouts" 
          value={summary.pendingInvoices.toString()}
          className="border-l-4 border-l-status-warning"
        />
        <Card 
          variant="kpi" 
          label="Average Order Value" 
          value={formatCurrency(summary.averageOrderValue)}
          className="border-l-4 border-l-primary"
        />
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <CreditCard className="w-5 h-5 text-slate-500" />
          <h3 className="font-bold text-slate-800">Recent Transactions</h3>
        </div>
        
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction ID</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.length > 0 ? (
              invoices.map((inv) => (
                <TableRow key={inv.id} isZebra>
                  <TableCell className="font-medium text-slate-900">
                    #INV-{inv.id}
                  </TableCell>
                  <TableCell>
                    {formatDate(inv.created_at || new Date().toISOString())}
                  </TableCell>
                  <TableCell className="font-semibold">
                    {formatCurrency(inv.amount)}
                  </TableCell>
                  <TableCell>
                    <Badge variant={inv.status === 'paid' ? 'success' : 'warning'}>
                      {inv.status === 'paid' ? 'Paid' : 'Pending'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      onClick={() => handleDownloadInvoice(inv.id)}
                      className="flex items-center gap-1 ml-auto"
                    >
                      <Download size={14} />
                      Download
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10 text-slate-500">
                  No transactions found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </Container>
  );
}
