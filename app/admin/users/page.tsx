'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { createClientComponentClient } from '@supabase/auth-helpers-nextjs';
import { Search, Ban, CheckCircle, Mail, Phone } from 'lucide-react';
import { showToast } from '@/components/ui/toast';

interface User {
  id: string;
  email: string;
  full_name: string;
  phone_number: string;
  department: string;
  employee_id: string;
  role: string;
  is_blocked: boolean;
  created_at: string;
  total_orders?: number;
  total_points?: number;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [secretCode, setSecretCode] = useState('');
  const [showSecretModal, setShowSecretModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const supabase = createClientComponentClient();

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [searchTerm, users]);

  async function fetchUsers() {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Fetch order counts for each user
      const usersWithStats = await Promise.all(
        (data || []).map(async (user) => {
          const { count } = await supabase
            .from('orders')
            .select('*', { count: 'exact', head: true })
            .eq('user_id', user.id);

          return {
            ...user,
            total_orders: count || 0,
            total_points: count || 0
          };
        })
      );

      setUsers(usersWithStats);
      setFilteredUsers(usersWithStats);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  }

  function filterUsers() {
    let filtered = [...users];

    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.employee_id?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredUsers(filtered);
  }

  function handleBlockUser(user: User) {
    setSelectedUser(user);
    setShowSecretModal(true);
  }

  async function confirmBlockUser() {
    if (!selectedUser) return;

    // Verify secret code
    if (secretCode !== process.env.NEXT_PUBLIC_ADMIN_SECRET_CODE && secretCode !== 'GMENU2026SecretCode!') {
      showToast('Invalid secret code', 'error');
      return;
    }

    try {
      const { error } = await supabase
        .from('users')
        .update({ is_blocked: !selectedUser.is_blocked })
        .eq('id', selectedUser.id);

      if (error) throw error;

      showToast(
        `User ${selectedUser.is_blocked ? 'unblocked' : 'blocked'} successfully`,
        'success'
      );
      setShowSecretModal(false);
      setSecretCode('');
      setSelectedUser(null);
      fetchUsers();
    } catch (error) {
      console.error('Error updating user:', error);
      showToast('Failed to update user status', 'error');
    }
  }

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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">User Management</h1>
        <p className="text-gray-600">Manage platform users and their access</p>
      </div>

      {/* Search */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by name, email, department, or employee ID..."
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Users Grid */}
      {filteredUsers.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-gray-600">No users found matching your criteria</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((user) => (
            <Card key={user.id} className={`${user.is_blocked ? 'border-red-300 bg-red-50' : ''} hover:shadow-lg transition-shadow`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      {user.full_name || 'No Name'}
                    </h3>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        user.role === 'admin' 
                          ? 'bg-purple-100 text-purple-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        {user.role || 'user'}
                      </span>
                      {user.is_blocked && (
                        <span className="px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-800">
                          Blocked
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <Mail className="w-4 h-4 mr-2" />
                    <span className="truncate">{user.email}</span>
                  </div>
                  {user.phone_number && (
                    <div className="flex items-center text-gray-600">
                      <Phone className="w-4 h-4 mr-2" />
                      <span>{user.phone_number}</span>
                    </div>
                  )}
                  {user.department && (
                    <div className="text-gray-600">
                      <span className="font-medium">Dept:</span> {user.department}
                    </div>
                  )}
                  {user.employee_id && (
                    <div className="text-gray-600">
                      <span className="font-medium">ID:</span> {user.employee_id}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4 p-3 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{user.total_orders || 0}</div>
                    <div className="text-xs text-gray-600">Orders</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-gray-900">{user.total_points || 0}</div>
                    <div className="text-xs text-gray-600">Points</div>
                  </div>
                </div>

                <div className="text-xs text-gray-500 mb-4">
                  Joined: {new Date(user.created_at).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                  })}
                </div>

                {user.role !== 'admin' && (
                  <button
                    onClick={() => handleBlockUser(user)}
                    className={`w-full flex items-center justify-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                      user.is_blocked
                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                        : 'bg-red-100 text-red-700 hover:bg-red-200'
                    }`}
                  >
                    {user.is_blocked ? (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        <span>Unblock User</span>
                      </>
                    ) : (
                      <>
                        <Ban className="w-4 h-4" />
                        <span>Block User</span>
                      </>
                    )}
                  </button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <div className="mt-4 text-sm text-gray-600">
        Showing {filteredUsers.length} of {users.length} users
      </div>

      {/* Secret Code Modal */}
      {showSecretModal && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full">
            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {selectedUser.is_blocked ? 'Unblock' : 'Block'} User
              </h3>
              <p className="text-gray-600 mb-4">
                You are about to {selectedUser.is_blocked ? 'unblock' : 'block'} <strong>{selectedUser.full_name}</strong>.
                Please enter the admin secret code to confirm.
              </p>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Admin Secret Code *
                </label>
                <Input
                  type="password"
                  value={secretCode}
                  onChange={(e) => setSecretCode(e.target.value)}
                  placeholder="Enter secret code"
                  className="mb-2"
                />
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={confirmBlockUser}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Confirm
                </button>
                <button
                  onClick={() => {
                    setShowSecretModal(false);
                    setSecretCode('');
                    setSelectedUser(null);
                  }}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
