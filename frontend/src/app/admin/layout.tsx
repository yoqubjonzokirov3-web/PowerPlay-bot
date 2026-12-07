import type { Metadata } from 'next';
import AdminShell from '@/components/features/admin/AdminShell';

export const metadata: Metadata = {
  title: 'PowerPlay Admin',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <AdminShell>{children}</AdminShell>;
}
