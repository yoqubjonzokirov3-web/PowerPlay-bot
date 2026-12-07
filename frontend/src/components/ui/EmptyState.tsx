import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  text?: string;
}

export default function EmptyState({ icon: Icon, title, text }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center px-6 py-16 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-soft text-muted">
        <Icon size={24} />
      </div>
      <p className="mt-4 text-[15px] font-semibold">{title}</p>
      {text && <p className="mt-1 text-[13px] text-muted">{text}</p>}
    </div>
  );
}
