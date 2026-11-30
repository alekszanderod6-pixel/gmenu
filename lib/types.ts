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
