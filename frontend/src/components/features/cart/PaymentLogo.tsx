'use client';

import { Banknote, Smartphone } from 'lucide-react';
import SafeImage from '@/components/ui/SafeImage';

/** To'lov tizimlari logotiplari: frontend/public/images/payments/{id}.png (click.png, payme.png, paynet.png) */
export const paymentLogoSrc = (id: string) => `/images/payments/${id}.png`;

interface PaymentLogoProps {
  id: string;
  /** Ikonka o'lchami (logotip topilmaganda) */
  size?: number;
  className?: string;
}

/** Naqd — ikonka; Click / Payme / Paynet — do'kon yuklagan logotip (yo'q bo'lsa — ikonka) */
export default function PaymentLogo({ id, size = 18, className = 'h-full w-full object-contain' }: PaymentLogoProps) {
  if (id === 'naqd') return <Banknote size={size} />;
  return <SafeImage src={paymentLogoSrc(id)} alt={id} className={className} fallback={<Smartphone size={size} />} />;
}
