import type { ReactNode } from 'react';

interface StatCardProps {
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  accent?: string;
}

export default function StatCard({ label, value, hint, accent = 'text-ink' }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-line bg-white p-4">
      <p className="text-[12.5px] font-medium text-muted">{label}</p>
      <p className={`mt-1.5 text-[22px] font-extrabold tracking-[-0.02em] ${accent}`}>{value}</p>
      {hint && <p className="mt-0.5 text-[12px] text-muted">{hint}</p>}
    </div>
  );
}
