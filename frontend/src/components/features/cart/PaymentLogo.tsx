'use client';

import { Banknote, Smartphone } from 'lucide-react';
import SafeImage from '@/components/ui/SafeImage';

/** To'lov usullari rasmlari: frontend/public/images/payments/{id}.png (naqd.png, click.png, payme.png, paynet.png) */
export const paymentLogoSrc = (id: string) => `/images/payments/${id}.png`;

interface PaymentLogoProps {
  id: string;
  /** Ikonka o'lchami (logotip topilmaganda) */
  size?: number;
  className?: string;
}

/** Do'kon yuklagan rasm; fayl yo'q bo'lsa — ikonka */
export default function PaymentLogo({ id, size = 18, className = 'h-full w-full object-contain' }: PaymentLogoProps) {
  const Icon = id === 'naqd' ? Banknote : Smartphone;
  return <SafeImage src={paymentLogoSrc(id)} alt={id} className={className} fallback={<Icon size={size} />} />;
}
