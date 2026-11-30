'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { Card, CardContent } from '@/components/ui/card';
import { UtensilsCrossed, TrendingUp, Calendar, Award } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    monthlyOrders: 0,
    points: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { count: totalCount } = await supabase
        .from('orders')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id);

      const currentMonth = new Date().getMonth() + 1;
      const currentYear = new Date().getFullYear();
      const { count: monthlyCount } = await supabase
        .from('orders')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .gte('order_date', `${currentYear}-${String(currentMonth).padStart(2, '0')}-01`);

      setStats({
        totalOrders: totalCount || 0,
        monthlyOrders: monthlyCount || 0,
        points: monthlyCount || 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>;
  }

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 text-white shadow-xl">
        <h1 className="text-3xl font-bold mb-2">Welcome to FoodHub! 🍽️</h1>
        <p className="text-primary-100">Order your favorite meals and track your points</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalOrders}</p>
              </div>
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <UtensilsCrossed className="h-6 w-6 text-primary-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">This Month</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stats.monthlyOrders}</p>
              </div>
              <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
                <Calendar className="h-6 w-6 text-secondary-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Points</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{stats.points}</p>
              </div>
              <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center">
                <Award className="h-6 w-6 text-accent-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <h2 className="text-2xl font-bold mb-4">Today's Menu</h2>
          <p className="text-gray-600 mb-4">Check out what's available for today!</p>
          <Link href="/dashboard/menu">
            <Button>View Menu & Order</Button>
          </Link>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link href="/dashboard/menu" className="block p-4 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors">
                <p className="font-semibold text-primary-700">📋 View Menu</p>
                <p className="text-sm text-gray-600">See today's available meals</p>
              </Link>
              <Link href="/dashboard/orders" className="block p-4 bg-secondary-50 rounded-lg hover:bg-secondary-100 transition-colors">
                <p className="font-semibold text-secondary-700">📊 Order History</p>
                <p className="text-sm text-gray-600">Track all your orders</p>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="text-xl font-bold mb-4">About Points</h3>
            <p className="text-gray-600 mb-3">Every order = 1 point</p>
            <p className="text-gray-600 mb-3">Each meal costs GH₵37.00</p>
            <p className="text-sm text-gray-500">Your bill will be calculated at month-end based on your total points.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
