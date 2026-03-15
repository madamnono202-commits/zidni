const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

async function fetchApi<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status}`);
  }
  return res.json();
}

export interface Product {
  id: string;
  name_ar: string;
  name_fr: string;
  description_ar: string;
  description_fr: string;
  price: number;
  old_price: number;
  category: string;
  image: string;
  images: string[];
  badge: string;
  badge_text_ar: string;
  badge_text_fr: string;
  in_stock: boolean;
  rating: number;
  reviews: number;
  featured: boolean;
}

export interface Category {
  id: string;
  name_ar: string;
  name_fr: string;
  icon: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title_ar: string;
  title_fr: string;
  excerpt_ar: string;
  excerpt_fr: string;
  content_ar: string;
  content_fr: string;
  image: string;
  category: string;
  date: string;
  author: string;
}

export interface PromoCode {
  id: string;
  code: string;
  discount_percent: number;
  description_ar: string;
  description_fr: string;
  min_order: number;
  max_discount: number;
  active: boolean;
  expires: string;
}

export interface Order {
  id: string;
  full_name: string;
  phone: string;
  city: string;
  address: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  total: number;
  promo_code: string | null;
  status: string;
  created_at: string;
}

export interface OrderItem {
  product_id: string;
  name_ar: string;
  name_fr: string;
  price: number;
  quantity: number;
  image: string;
}

export interface AdminStats {
  total_orders: number;
  total_revenue: number;
  pending_orders: number;
  completed_orders: number;
  total_products: number;
  total_blog_posts: number;
  active_promos: number;
}

export const api = {
  getCategories: () => fetchApi<Category[]>('/api/categories'),
  getProducts: (params?: { category?: string; featured?: boolean; search?: string; limit?: number }) => {
    const searchParams = new URLSearchParams();
    if (params?.category) searchParams.set('category', params.category);
    if (params?.featured !== undefined) searchParams.set('featured', String(params.featured));
    if (params?.search) searchParams.set('search', params.search);
    if (params?.limit) searchParams.set('limit', String(params.limit));
    const qs = searchParams.toString();
    return fetchApi<Product[]>(`/api/products${qs ? `?${qs}` : ''}`);
  },
  getProduct: (id: string) => fetchApi<Product>(`/api/products/${id}`),
  createOrder: (data: { full_name: string; phone: string; city: string; address: string; items: { product_id: string; quantity: number }[]; promo_code?: string }) =>
    fetchApi<Order>('/api/orders', { method: 'POST', body: JSON.stringify(data) }),
  getOrders: () => fetchApi<Order[]>('/api/orders'),
  updateOrderStatus: (orderId: string, status: string) =>
    fetchApi<Order>(`/api/orders/${orderId}?status=${status}`, { method: 'PATCH' }),
  getBlogPosts: () => fetchApi<BlogPost[]>('/api/blog'),
  getBlogPost: (id: string) => fetchApi<BlogPost>(`/api/blog/${id}`),
  getPromos: () => fetchApi<PromoCode[]>('/api/promos'),
  validatePromo: (code: string) =>
    fetchApi<{ valid: boolean; discount_percent: number; description_ar: string; description_fr: string; min_order: number; max_discount: number }>('/api/promos/validate', { method: 'POST', body: JSON.stringify({ code }) }),
  chat: (message: string, language: string) =>
    fetchApi<{ response: string; language: string }>('/api/chat', { method: 'POST', body: JSON.stringify({ message, language }) }),
  getAdminStats: () => fetchApi<AdminStats>('/api/admin/stats'),
};
