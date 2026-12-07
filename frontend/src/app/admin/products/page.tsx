import type { Metadata } from 'next';
import ProductsView from '@/components/features/admin/ProductsView';

export const metadata: Metadata = { title: 'Mahsulotlar — PowerPlay Admin' };

export default function AdminProductsPage() {
  return <ProductsView />;
}
