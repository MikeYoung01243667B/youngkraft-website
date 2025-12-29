
import { Product, Category, CartItem } from '../types';

const MOCK_CATEGORIES: Category[] = [
  { id: 'cat-web', name: 'Web Architecture', slug: 'web' },
  { id: 'cat-mobile', name: 'Mobile Ecosystems', slug: 'mobile' },
  { id: 'cat-design', name: 'Product Design', slug: 'design' },
  { id: 'cat-consult', name: 'Tech Discovery', slug: 'consulting' },
];

const MOCK_PRODUCTS: Product[] = [
  {
    id: 'srv-1',
    title: 'MVP Engineering Block',
    price: 45000.00,
    description: 'Custom Next.js & Node.js architecture built for rapid Ghanaian market entry. Includes CI/CD and production infrastructure.',
    category_id: 'cat-web',
    category_name: 'Web Architecture',
    image_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
    inventory_count: 2,
    rating: 4.9,
    features: ['Next.js 15', 'PostgreSQL', 'Cloud Deployment']
  },
  {
    id: 'srv-2',
    title: 'Native Mobile Genesis',
    price: 85000.00,
    description: 'High-fidelity iOS and Android hybrid application with local payment gateway integration (M-Pesa/Mobile Money).',
    category_id: 'cat-mobile',
    category_name: 'Mobile Ecosystems',
    image_url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800',
    inventory_count: 1,
    rating: 5.0,
    features: ['React Native', 'MoMo Integration', 'Biometrics']
  },
  {
    id: 'srv-3',
    title: 'Artisanal Design System',
    price: 32000.00,
    description: 'Comprehensive design tokens, Figma libraries, and accessibility-first components for enterprise-scale platforms.',
    category_id: 'cat-design',
    category_name: 'Product Design',
    image_url: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=800',
    inventory_count: 3,
    rating: 4.8,
    features: ['Figma Workspace', 'WCAG 2.1 Audit', 'Brand Book']
  },
  {
    id: 'srv-4',
    title: 'Infrastructure Scale-up',
    price: 55000.00,
    description: 'Kubernetes orchestration, serverless migration, and security hardening for existing high-traffic digital products.',
    category_id: 'cat-web',
    category_name: 'Web Architecture',
    image_url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800',
    inventory_count: 2,
    rating: 4.7,
    features: ['Terraform', 'Auto-scaling', 'Vulnerability Scan']
  }
];

export const fetchProducts = async (params: { categoryId?: string; search?: string } = {}): Promise<{ products: Product[], total: number }> => {
  await new Promise(resolve => setTimeout(resolve, 600));
  let filtered = [...MOCK_PRODUCTS];
  if (params.categoryId) filtered = filtered.filter(p => p.category_id === params.categoryId);
  if (params.search) {
    const s = params.search.toLowerCase();
    filtered = filtered.filter(p => p.title.toLowerCase().includes(s) || p.description.toLowerCase().includes(s));
  }
  return { products: filtered, total: filtered.length };
};

export const fetchCategories = async (): Promise<Category[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return MOCK_CATEGORIES;
};

export const processCheckout = async (items: CartItem[], details: any): Promise<{ success: boolean; orderId?: string; error?: string }> => {
  await new Promise(resolve => setTimeout(resolve, 2000));
  return { 
    success: true, 
    orderId: `YNG-${Math.random().toString(36).substr(2, 9).toUpperCase()}` 
  };
};