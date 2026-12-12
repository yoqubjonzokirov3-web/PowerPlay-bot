import type { Metadata } from 'next';
import PaymentSettingsView from '@/components/features/admin/PaymentSettingsView';

export const metadata: Metadata = { title: "To'lov sozlamalari — PowerPlay Admin" };

export default function AdminSettingsPage() {
  return <PaymentSettingsView />;
}
