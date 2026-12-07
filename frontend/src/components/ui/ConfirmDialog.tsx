'use client';

import type { ReactNode } from 'react';
import { LoaderCircle } from 'lucide-react';
import Modal from './Modal';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  text: ReactNode;
  confirmLabel?: string;
  busy?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ConfirmDialog({ open, title, text, confirmLabel = "O'chirish", busy, onCancel, onConfirm }: ConfirmDialogProps) {
  return (
    <Modal open={open} title={title} onClose={onCancel} width="max-w-[420px]">
      <div className="px-6 py-5 text-[14px] leading-relaxed text-ink/70">{text}</div>
      <div className="flex justify-end gap-2 border-t border-line px-6 py-4">
        <button onClick={onCancel} className="h-10 rounded-xl px-4 text-[14px] font-medium text-ink/70 hover:bg-soft">
          Bekor qilish
        </button>
        <button
          onClick={onConfirm}
          disabled={busy}
          className="flex h-10 items-center gap-2 rounded-xl bg-danger px-4 text-[14px] font-semibold text-white disabled:opacity-60"
        >
          {busy && <LoaderCircle size={16} className="animate-spin" />}
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
