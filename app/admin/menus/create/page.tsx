'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { Plus, X, Save, ArrowLeft } from 'lucide-react';
import { showToast } from '@/components/ui/toast';
import { useRouter } from 'next/navigation';

export default function CreateMenuPage() {
  const router = useRouter();
  const supabase = createClientComponentClient();
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    menu_type: 'MARS 100',
    send_notification: false
  });
  const [menuItems, setMenuItems] = useState<string[]>(['']);

  function handleAddItem() {
    setMenuItems([...menuItems, '']);
  }

  function handleRemoveItem(index: number) {
    if (menuItems.length > 1) {
      setMenuItems(menuItems.filter((_, i) => i !== index));
    }
  }

  function handleItemChange(index: number, value: string) {
    const newItems = [...menuItems];
    newItems[index] = value;
    setMenuItems(newItems);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Validation
    if (!formData.date) {
      showToast('Please select a date', 'error');
      return;
    }

    const validItems = menuItems.filter(item => item.trim() !== '');
    if (validItems.length === 0) {
      showToast('Please add at least one menu item', 'error');
      return;
    }

    setSaving(true);

    try {
      const { error } = await supabase
        .from('menus')
        .insert({
          date: formData.date,
          menu_type: formData.menu_type,
          items: validItems,
          send_notification: formData.send_notification
        });

      if (error) throw error;

      showToast('Menu created successfully!', 'success');
      
      // If notification enabled, could trigger notification here
      if (formData.send_notification) {
        showToast('Notification will be sent to all users', 'success');
      }

      router.push('/admin/menus');
    } catch (error) {
      console.error('Error creating menu:', error);
      showToast('Failed to create menu', 'error');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="px-4 py-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <a
          href="/admin/menus"
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Menus</span>
        </a>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Menu</h1>
        <p className="text-gray-600">Add a new menu for a specific date</p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Menu Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date *
                </label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Menu Type *
                </label>
                <select
                  value={formData.menu_type}
                  onChange={(e) => setFormData({ ...formData, menu_type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="MARS 100">MARS 100</option>
                  <option value="TITAN 130">TITAN 130</option>
                </select>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
              <input
                type="checkbox"
                id="send_notification"
                checked={formData.send_notification}
                onChange={(e) => setFormData({ ...formData, send_notification: e.target.checked })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="send_notification" className="text-sm font-medium text-gray-900 cursor-pointer">
                Send push notification to all users when menu is created
              </label>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Menu Items</CardTitle>
              <button
                type="button"
                onClick={handleAddItem}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Add Item</span>
              </button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {menuItems.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="flex-1">
                  <Input
                    type="text"
                    value={item}
                    onChange={(e) => handleItemChange(index, e.target.value)}
                    placeholder={`Menu item ${index + 1} (e.g., Jollof Rice with Chicken)`}
                  />
                </div>
                {menuItems.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveItem(index)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            ))}
            <p className="text-sm text-gray-500 mt-2">
              Add traditional Ghanaian dishes and other menu options
            </p>
          </CardContent>
        </Card>

        <div className="flex items-center space-x-4">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Save className="w-5 h-5" />
            <span>{saving ? 'Creating...' : 'Create Menu'}</span>
          </button>
          <a
            href="/admin/menus"
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Cancel
          </a>
        </div>
      </form>
    </div>
  );
}
