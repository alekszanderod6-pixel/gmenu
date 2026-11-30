'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { Download, FileText, CreditCard, Calendar } from 'lucide-react';

interface BillingRecord {
  id: string;
  billing_month: string;
  total_orders: number;
  total_amount: number;
  payment_status: 'pending' | 'paid' | 'overdue';
  payment_date: string | null;
  payment_method: string | null;
  invoice_url: string | null;
}

export default function BillingPage() {
  const [billingRecords, setBillingRecords] = useState<BillingRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalDue, setTotalDue] = useState(0);
  const supabase = createClientComponentClient();

  useEffect(() => {
    fetchBilling();
  }, []);

  async function fetchBilling() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('billing')
        .select('*')
        .eq('user_id', user.id)
        .order('billing_month', { ascending: false });

      if (error) throw error;
      
      setBillingRecords(data || []);
      
      // Calculate total due
      const due = (data || [])
        .filter(record => record.payment_status === 'pending' || record.payment_status === 'overdue')
        .reduce((sum, record) => sum + record.total_amount, 0);
      
      setTotalDue(due);
    } catch (error) {
      console.error('Error fetching billing:', error);
    } finally {
      setLoading(false);
    }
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

  const downloadInvoice = (invoiceUrl: string | null) => {
    if (invoiceUrl) {
      window.open(invoiceUrl, '_blank');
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
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Billing & Payments</h1>
        <p className="text-gray-600">Manage your monthly food bills and payment history</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Due
            </CardTitle>
            <CreditCard className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              GH₵{totalDue.toFixed(2)}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Outstanding balance
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Current Month
            </CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {new Date().toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Billing period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              Total Records
            </CardTitle>
            <FileText className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              {billingRecords.length}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Billing statements
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Billing Records */}
      {billingRecords.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <FileText className="w-16 h-16 text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Billing Records</h3>
            <p className="text-gray-600">Your billing statements will appear here</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {billingRecords.map((record) => (
            <Card key={record.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <h3 className="text-lg font-semibold text-gray-900">
                        {new Date(record.billing_month + '-01').toLocaleDateString('en-GB', {
                          month: 'long',
                          year: 'numeric'
                        })}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(record.payment_status)}`}>
                        {record.payment_status.charAt(0).toUpperCase() + record.payment_status.slice(1)}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Total Orders:</span>
                        <span className="ml-2 font-semibold text-gray-900">{record.total_orders}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Amount:</span>
                        <span className="ml-2 font-semibold text-gray-900">GH₵{record.total_amount.toFixed(2)}</span>
                      </div>
                      {record.payment_date && (
                        <div>
                          <span className="text-gray-600">Paid On:</span>
                          <span className="ml-2 font-semibold text-gray-900">
                            {new Date(record.payment_date).toLocaleDateString('en-GB', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                      )}
                      {record.payment_method && (
                        <div>
                          <span className="text-gray-600">Method:</span>
                          <span className="ml-2 font-semibold text-gray-900">{record.payment_method}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {record.invoice_url && (
                    <button
                      onClick={() => downloadInvoice(record.invoice_url)}
                      className="ml-4 flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>Invoice</span>
                    </button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
