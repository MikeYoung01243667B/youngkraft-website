
export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  description: string;
  category_id: string;
  category_name: string;
  image_url: string;
  inventory_count: number;
  rating: number;
  features: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export type ViewState = 'home' | 'checkout' | 'success' | 'dashboard';

export interface CheckoutFormData {
  email: string;
  companyName: string;
  contactName: string;
  projectDescription: string;
  timeline: string;
  budgetRange: string;
}
