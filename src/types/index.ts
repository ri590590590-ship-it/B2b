// ============================================================
// Database Entity Types
// ============================================================

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  company: string | null;
  role: "customer" | "admin" | "super_admin";
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  icon: string | null;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
  product_count?: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  sku: string;
  description: string | null;
  short_description: string | null;
  category_id: string | null;
  category?: Category;
  unit_price: number;
  moq: number;
  unit: string;
  stock: number | null;
  is_active: boolean;
  is_featured: boolean;
  images: ProductImage[];
  created_at: string;
  updated_at: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  url: string;
  alt_text: string | null;
  sort_order: number;
}

export interface Order {
  id: string;
  user_id: string | null;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  company: string | null;
  delivery_address: string;
  city: string;
  notes: string | null;
  subtotal: number;
  total: number;
  status: OrderStatus;
  payment_method: string | null;
  payment_status: PaymentStatus;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  product_name: string;
  product_sku: string;
  quantity: number;
  unit_price: number;
  total_price: number;
}

export interface OrderWithItems extends Order {
  items: OrderItem[];
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentStatus =
  | "unpaid"
  | "pending_verification"
  | "paid"
  | "refunded";

export interface Payment {
  id: string;
  order_id: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  transaction_id: string | null;
  verification_image: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export type PaymentMethod =
  | "bank_transfer"
  | "jazzcash"
  | "easypaisa"
  | "cod";

// ============================================================
// Cart Types
// ============================================================

export interface CartItem {
  id: string;
  product_id: string;
  name: string;
  slug: string;
  sku: string;
  image_url: string | null;
  unit_price: number;
  quantity: number;
  moq: number;
  unit: string;
  stock: number | null;
}

export interface CartState {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
}

// ============================================================
// API Response Types
// ============================================================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// ============================================================
// Form Types
// ============================================================

export interface CheckoutFormData {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  company: string;
  delivery_address: string;
  city: string;
  notes: string;
  payment_method: PaymentMethod;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

// ============================================================
// Admin Stats Types
// ============================================================

export interface AdminStats {
  totalProducts: number;
  totalOrders: number;
  totalCustomers: number;
  totalRevenue: number;
  recentOrders: Order[];
  ordersByStatus: Record<OrderStatus, number>;
}
