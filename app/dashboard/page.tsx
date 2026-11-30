'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { Menu, Order } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { formatDate, formatCurrency, isOrderingOpen } from '@/lib/utils';
import { UtensilsCrossed, TrendingUp, Calendar, Award, FileText } from 'lucide-react';
import Image from 'next/image';

export default function DashboardPage() {
  const [todayMenus, setTodayMenus] = useState<Menu[]>([]);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [stats, setStats] = useState({
    totalOrders: 0,
    monthlyOrders: 0,
    points: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  async function loadDashboardData() {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const today = new Date().toISOString().split('T')[0];

      // Load today's menus
      const { data: menusData } = await supabase
        .from('menus')
        .select('*')
        .eq('date', today)
        .order('menu_type');

      setTodayMenus(menusData || []);

      // Load recent orders
      const { data: ordersData } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(5);

      setRecentOrders(ordersData || []);

      // Load stats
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
      console.error('Error loading dashboard:', error);
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 text-white shadow-xl">
        <h1 className="text-3xl font-bold mb-2">Welcome to FoodHub! 🍽️</h1>
        <p className="text-primary-100">
          Order your favorite meals and track your monthly consumption
        </p>
      </div>

      {/* Stats Grid */}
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

      {/* Today's Menu */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Today's Menu - {formatDate(new Date())}</span>
            <Link href="/dashboard/menu">
              <Button size="sm">View All Menus</Button>
            </Link>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {todayMenus.length > 0 ? (
            <div className="space-y-6">
              {todayMenus.map((menu) => {
                const isOpen = isOrderingOpen(menu.ordering_start, menu.ordering_end);
                return (
                  <div key={menu.id} className="border rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-gray-800">
                        {menu.menu_type === 'MARS_100' ? 'Mars 100' : 'Titan 130'}
                      </h3>
                      {isOpen ? (
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
                          Ordering Open
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold">
                          Closed
                        </span>
                      )}
                    </div>
                    <div className="grid gap-2">
                      {(menu.items as any[]).map((item, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-gray-700">
                          <span className="w-2 h-2 bg-primary-500 rounded-full"></span>
                          <span>{item.name}</span>
                        </div>
                      ))}
                    </div>
                    {isOpen && (
                      <Link href={`/dashboard/menu?order=${menu.id}`}>
                        <Button className="mt-4 w-full">Order Now</Button>
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <UtensilsCrossed className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No menu available for today</p>
              <p className="text-gray-400 text-sm mt-2">Check back later or view previous menus</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Orders */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Recent Orders</span>
            <Link href="/dashboard/orders">
              <Button variant="outline" size="sm">View All</Button>
            </Link>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recentOrders.length > 0 ? (
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div>
                    <p className="font-semibold text-gray-800">{order.selected_item}</p>
                    <p className="text-sm text-gray-500">{formatDate(order.order_date)}</p>
                  </div>
                  <div className="text-right">
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                      {order.menu_type === 'MARS_100' ? 'Mars 100' : 'Titan 130'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <FileText className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No orders yet</p>
              <Link href="/dashboard/menu">
                <Button className="mt-4">Place Your First Order</Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
