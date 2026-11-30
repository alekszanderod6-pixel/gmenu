'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { Menu } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils';
import toast from 'react-hot-toast';
import { Clock } from 'lucide-react';

export default function MenuPage() {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [orderingMenuId, setOrderingMenuId] = useState<string | null>(null);

  useEffect(() => {
    loadMenus();
  }, []);

  async function loadMenus() {
    try {
      const today = new Date().toISOString().split('T')[0];
      
      const { data, error } = await supabase
        .from('menus')
        .select('*')
        .gte('date', today)
        .order('date', { ascending: true })
        .order('menu_type');

      if (error) throw error;
      setMenus(data || []);
    } catch (error) {
      console.error('Error loading menus:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleOrder(menuId: string, menuType: string, item: any) {
    setOrderingMenuId(menuId);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Not authenticated');

      const menu = menus.find(m => m.id === menuId);
      if (!menu) throw new Error('Menu not found');

      const { error } = await supabase.from('orders').insert({
        user_id: user.id,
        menu_id: menuId,
        menu_type: menuType,
        selected_item: item.name,
        order_date: menu.date,
        price: 37.00
      });

      if (error) throw error;

      toast.success('Order placed successfully! 🎉');
      loadMenus();
    } catch (error: any) {
      toast.error(error.message || 'Failed to place order');
    } finally {
      setOrderingMenuId(null);
    }
  }

  function isOrderingOpen(start: string, end: string): boolean {
    const now = new Date();
    const startDate = new Date(start);
    const endDate = new Date(end);
    return now >= startDate && now <= endDate;
  }

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-[400px]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
    </div>;
  }

  if (menus.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6 text-center py-12">
          <p className="text-xl text-gray-500">No menus available yet</p>
          <p className="text-gray-400 mt-2">Check back later for today's menu</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Today's Menu</h1>
        <p className="text-gray-600">Select your meal from Mars 100 or Titan 130</p>
      </div>

      <div className="grid gap-6">
        {menus.map((menu) => {
          const isOpen = isOrderingOpen(menu.ordering_start, menu.ordering_end);
          const items = Array.isArray(menu.items) ? menu.items : [];

          return (
            <Card key={menu.id}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                      {menu.menu_type === 'MARS_100' ? '🔴 Mars 100' : '🔵 Titan 130'}
                    </h2>
                    <p className="text-gray-500">{formatDate(menu.date)}</p>
                  </div>
                  {isOpen ? (
                    <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>Ordering Open</span>
                    </span>
                  ) : (
                    <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-semibold">
                      Closed
                    </span>
                  )}
                </div>

                <div className="space-y-3 mb-4">
                  {items.map((item: any, idx: number) => (
                    <div key={idx} className="p-4 bg-gray-50 rounded-lg flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-gray-800">{item.name}</p>
                        {item.description && (
                          <p className="text-sm text-gray-500">{item.description}</p>
                        )}
                      </div>
                      {isOpen && (
                        <Button
                          onClick={() => handleOrder(menu.id, menu.menu_type, item)}
                          isLoading={orderingMenuId === menu.id}
                          size="sm"
                        >
                          Order
                        </Button>
                      )}
                    </div>
                  ))}
                </div>

                <div className="text-sm text-gray-500 border-t pt-4">
                  <p>Price: GH₵37.00 per meal</p>
                  <p>Ordering: {new Date(menu.ordering_start).toLocaleTimeString()} - {new Date(menu.ordering_end).toLocaleTimeString()}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
