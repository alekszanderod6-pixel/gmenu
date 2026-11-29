export type MenuType = 'MARS_100' | 'TITAN_130';

export interface Profile {
  id: string;
  email: string;
  full_name: string;
  phone_number?: string;
  department?: string;
  is_admin: boolean;
  is_blocked: boolean;
  created_at: string;
  updated_at: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
}

export interface Menu {
  id: string;
  menu_type: MenuType;
  date: string;
  items: MenuItem[];
  ordering_start: string;
  ordering_end: string;
  send_notification: boolean;
  created_by?: string;
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  menu_id: string;
  menu_type: MenuType;
  selected_item: string;
  order_date: string;
  price: number;
  created_at: string;
}

export interface Bill {
  id: string;
  user_id: string;
  month: number;
  year: number;
  total_orders: number;
  total_amount: number;
  is_sent: boolean;
  sent_at?: string;
  created_at: string;
}

export interface PaymentDetails {
  id: string;
  payment_method: string;
  account_number: string;
  account_name: string;
  network?: string;
  additional_info?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface SupportMessage {
  id: string;
  user_id: string;
  subject: string;
  message: string;
  admin_response?: string;
  status: 'open' | 'responded' | 'closed';
  created_at: string;
  updated_at: string;
}

export interface Notification {
  id: string;
  user_id?: string;
  title: string;
  message: string;
  type: 'menu' | 'bill' | 'general';
  is_read: boolean;
  created_at: string;
}

export interface OrderWithDetails extends Order {
  menu?: Menu;
  profile?: Profile;
}

export interface UserOrderSummary {
  user_id: string;
  user_name: string;
  user_email: string;
  department?: string;
  total_orders: number;
  total_amount: number;
  orders: Order[];
}
