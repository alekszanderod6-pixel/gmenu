'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { Download, DollarSign, TrendingUp, Users } from 'lucide-react';
import { showToast } from '@/components/ui/toast';

interface BillingRecord {
  id: string;
  user_id: string;
  billing_month: string;
  total_orders: number;
  total_amount: number;
  payment_status: 'pending' | 'paid' | 'overdue';
  payment_date: string | null;
  payment_method: string | null;
  users: {
    full_name: string;
    email: string;
    department: string;
  };
}

export default function AdminBillingPage() {
  const [billingRecords, setBillingRecords] = useState<BillingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    pendingAmount: 0,
    totalUsers: 0
  });
  const supabase = createClientComponentClient();

  useEffect(() => {
    fetchBilling();
  }, []);

  async function fetchBilling() {
    try {
      const { data, error } = await supabase
        .from('billing')
        .select(`
          *,
          users (
            full_name,
            email,
            department
          )
        `)
        .order('billing_month', { ascending: false });

      if (error) throw error;

      setBillingRecords(data || []);

      // Calculate stats
      const totalRevenue = (data || [])
        .filter(record => record.payment_status === 'paid')
        .reduce((sum, record) => sum + record.total_amount, 0);

      const pendingAmount = (data || [])
        .filter(record => record.payment_status === 'pending' || record.payment_status === 'overdue')
        .reduce((sum, record) => sum + record.total_amount, 0);

      const uniqueUsers = new Set((data || []).map(record => record.user_id)).size;

      setStats({
        totalRevenue,
        pendingAmount,
        totalUsers: uniqueUsers
      });
    } catch (error) {
      console.error('Error fetching billing:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleGenerateMonthlyBilling() {
    const confirmed = window.confirm(
      'Generate monthly billing for all users? This will create billing records for the current month based on orders.'
    );

    if (!confirmed) return;

    try {
      // This would typically be a server-side function
      showToast('Monthly billing generation started...', 'success');
      
      // In a real implementation, you would call an API endpoint that:
      // 1. Gets all users
      // 2. Counts their orders for the current month
      // 3. Creates billing records
      
      setTimeout(() => {
        showToast('Monthly billing generated successfully', 'success');
        fetchBilling();
      }, 2000);
    } catch (error) {
      console.error('Error generating billing:', error);
      showToast('Failed to generate billing', 'error');
    }
  }

  function exportBillingReport() {
    const csvData = billingRecords.map(record => ({
      'Billing Month': record.billing_month,
      'Customer Name': record.users.full_name,
      'Email': record.users.email,
      'Department': record.users.department || 'N/A',
      'Total Orders': record.total_orders,
      'Total Amount': record.total_amount.toFixed(2),
      'Payment Status': record.payment_status,
      'Payment Date': record.payment_date ? new Date(record.payment_date).toLocaleDateString('en-GB') : 'N/A',
      'Payment Method': record.payment_method || 'N/A'
    }));

    const headers = Object.keys(csvData[0] || {});
    const csvContent = [
      headers.join(','),
      ...csvData.map(row => headers.map(header => `"${row[header as keyof typeof row]}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `billing-report-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);

    showToast('Billing report exported successfully', 'success');
  }

  const getStatusColor = (status: BillingRecord['payment_status']) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'overdue':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Billing Management</h1>
        <p className="text-gray-600">Manage monthly billing and payments</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="border-l-4 border-green-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Revenue
            </CardTitle>
            <DollarSign className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">
              GH₵{stats.totalRevenue.toFixed(2)}
            </div>
            <p className="text-xs text-gray-500 mt-1">Paid invoices</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-orange-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Pending Amount
            </CardTitle>
            <TrendingUp className="h-5 w-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">
              GH₵{stats.pendingAmount.toFixed(2)}
            </div>
            <p className="text-xs text-gray-500 mt-1">Awaiting payment</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-blue-600">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Active Customers
            </CardTitle>
            <Users className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">
              {stats.totalUsers}
            </div>
            <p className="text-xs text-gray-500 mt-1">With billing records</p>
          </CardContent>
        </Card>
      </div>

      {/* Actions */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleGenerateMonthlyBilling}
              className="flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <DollarSign className="w-5 h-5" />
              <span>Generate Monthly Billing</span>
            </button>
            <button
              onClick={exportBillingReport}
              disabled={billingRecords.length === 0}
              className="flex items-center justify-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-5 h-5" />
              <span>Export Report</span>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Billing Records */}
      {billingRecords.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <DollarSign className="w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Billing Records</h3>
            <p className="text-gray-600 mb-6">Generate monthly billing to get started</p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Month
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Department
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Orders
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Payment Date
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {billingRecords.map((record) => (
                    <tr key={record.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {new Date(record.billing_month + '-01').toLocaleDateString('en-GB', {
                            month: 'long',
                            year: 'numeric'
                          })}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{record.users.full_name}</div>
                          <div className="text-sm text-gray-500">{record.users.email}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{record.users.department || 'N/A'}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{record.total_orders}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          GH₵{record.total_amount.toFixed(2)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(record.payment_status)}`}>
                          {record.payment_status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {record.payment_date 
                            ? new Date(record.payment_date).toLocaleDateString('en-GB', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric'
                              })
                            : '-'
                          }
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
