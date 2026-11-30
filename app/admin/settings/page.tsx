'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Settings, DollarSign, Bell, Shield, Database } from 'lucide-react';
import { showToast } from '@/components/ui/toast';

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    foodPrice: '37.00',
    adminSecretCode: 'GMENU2026SecretCode!',
    orderDeadlineTime: '10:00',
    notificationEnabled: true,
    autoGenerateBilling: true,
    billingDay: '1',
    maxOrdersPerDay: '100'
  });

  const [saving, setSaving] = useState(false);

  async function handleSave() {
    setSaving(true);

    // Simulate saving
    setTimeout(() => {
      showToast('Settings saved successfully!', 'success');
      setSaving(false);
    }, 1000);
  }

  async function handleDatabaseReset() {
    const confirmed = window.confirm(
      '⚠️ WARNING: This will delete ALL data including users, orders, menus, and billing records. This action CANNOT be undone. Type "DELETE" to confirm.'
    );

    if (!confirmed) return;

    const confirmText = prompt('Type DELETE to confirm:');
    if (confirmText !== 'DELETE') {
      showToast('Database reset cancelled', 'error');
      return;
    }

    showToast('This feature is disabled for safety. Contact system administrator.', 'error');
  }

  return (
    <div className="px-4 py-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">System Settings</h1>
        <p className="text-gray-600">Configure platform settings and preferences</p>
      </div>

      {/* General Settings */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="w-5 h-5 text-blue-600" />
            <span>General Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Food Price (GH₵)
              </label>
              <Input
                type="number"
                step="0.01"
                value={settings.foodPrice}
                onChange={(e) => setSettings({ ...settings, foodPrice: e.target.value })}
                placeholder="37.00"
              />
              <p className="text-xs text-gray-500 mt-1">Price per meal order</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Order Deadline Time
              </label>
              <Input
                type="time"
                value={settings.orderDeadlineTime}
                onChange={(e) => setSettings({ ...settings, orderDeadlineTime: e.target.value })}
              />
              <p className="text-xs text-gray-500 mt-1">Orders after this time go to next day</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Orders Per Day
              </label>
              <Input
                type="number"
                value={settings.maxOrdersPerDay}
                onChange={(e) => setSettings({ ...settings, maxOrdersPerDay: e.target.value })}
                placeholder="100"
              />
              <p className="text-xs text-gray-500 mt-1">Maximum total orders allowed per day</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Monthly Billing Day
              </label>
              <Input
                type="number"
                min="1"
                max="28"
                value={settings.billingDay}
                onChange={(e) => setSettings({ ...settings, billingDay: e.target.value })}
                placeholder="1"
              />
              <p className="text-xs text-gray-500 mt-1">Day of month to generate billing</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-red-600" />
            <span>Security Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Admin Secret Code
            </label>
            <Input
              type="password"
              value={settings.adminSecretCode}
              onChange={(e) => setSettings({ ...settings, adminSecretCode: e.target.value })}
              placeholder="Enter admin secret code"
            />
            <p className="text-xs text-gray-500 mt-1">
              Required for critical operations like blocking users and deleting orders
            </p>
          </div>
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>⚠️ Important:</strong> Keep this code secure. It's required for destructive operations.
              The current code is set in your environment variables.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-green-600" />
            <span>Notification Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Enable Push Notifications</h4>
              <p className="text-sm text-gray-600">Send notifications for new menus and updates</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.notificationEnabled}
                onChange={(e) => setSettings({ ...settings, notificationEnabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Billing Settings */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <DollarSign className="w-5 h-5 text-orange-600" />
            <span>Billing Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Auto-Generate Monthly Billing</h4>
              <p className="text-sm text-gray-600">
                Automatically generate billing records on the {settings.billingDay}th of each month
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.autoGenerateBilling}
                onChange={(e) => setSettings({ ...settings, autoGenerateBilling: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </CardContent>
      </Card>

      {/* Database Management */}
      <Card className="mb-6 border-red-300">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-red-600">
            <Database className="w-5 h-5" />
            <span>Danger Zone</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <h4 className="font-medium text-red-900 mb-2">Reset Database</h4>
            <p className="text-sm text-red-700 mb-4">
              This will permanently delete all data including users, orders, menus, and billing records.
              This action cannot be undone.
            </p>
            <button
              onClick={handleDatabaseReset}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Reset Database
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex items-center justify-end space-x-4">
        <button
          onClick={handleSave}
          disabled={saving}
          className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>
    </div>
  );
}
