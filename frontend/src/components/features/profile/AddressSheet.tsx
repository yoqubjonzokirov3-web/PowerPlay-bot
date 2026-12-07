'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin, X } from 'lucide-react';
import LocationField, { type Coords } from '@/components/features/location/LocationField';
import { haptic } from '@/hooks/useTelegram';
import type { TKey } from '@/lib/i18n';
import { useAddressStore } from '@/store/addressStore';
import { useT } from '@/store/langStore';
import { useUiStore } from '@/store/uiStore';

const LABELS: TKey[] = ['addr.home', 'addr.work', 'addr.other'];

/** Yangi manzil qo'shish oynasi (pastdan chiqadi) */
export default function AddressSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return <AnimatePresence>{open && <Sheet key="address-sheet" onClose={onClose} />}</AnimatePresence>;
}

function Sheet({ onClose }: { onClose: () => void }) {
  const t = useT();
  const [label, setLabel] = useState(() => t('addr.home'));
  const [address, setAddress] = useState('');
  const [coords, setCoords] = useState<Coords | null>(null);
  const [error, setError] = useState('');

  const save = () => {
    if (!address.trim() && !coords) {
      setError(t('addr.err'));
      haptic.error();
      return;
    }
    useAddressStore.getState().add({ label, address, lat: coords?.lat ?? null, lng: coords?.lng ?? null });
    haptic.success();
    useUiStore.getState().showToast(t('addr.saved'));
    onClose();
  };

  return (
    <>
      <motion.div
        className="fixed inset-0 z-50 bg-night/45 backdrop-blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[92dvh] max-w-[480px] flex-col overflow-hidden rounded-t-[30px] bg-white shadow-2xl"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 34, stiffness: 340 }}
      >
        <div className="flex shrink-0 items-center justify-between px-5 pb-2 pt-5">
          <h2 className="text-[20px] font-extrabold tracking-[-0.02em]">{t('addr.new')}</h2>
          <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full bg-soft" aria-label={t('common.close')}>
            <X size={18} strokeWidth={2.4} />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-5 pb-4 pt-2">
          <div>
            <p className="pb-1.5 text-[12.5px] font-semibold text-muted">{t('addr.name')}</p>
            <div className="flex gap-2">
              {LABELS.map((key) => {
                const value = t(key);
                const active = label === value;
                return (
                  <button
                    key={key}
                    onClick={() => {
                      haptic.select();
                      setLabel(value);
                    }}
                    className={`h-9 rounded-full px-4 text-[13.5px] font-semibold transition-colors ${
                      active ? 'bg-ink text-white' : 'bg-soft text-ink/75'
                    }`}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
            <input
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              maxLength={40}
              className="mt-2 h-12 w-full rounded-2xl bg-soft px-4 text-[15px] font-medium outline-none"
            />
          </div>

          <div className="flex items-start gap-3 rounded-2xl bg-soft px-4 pt-4">
            <MapPin size={18} className="mt-0.5 shrink-0 text-muted" />
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder={t('cart.addressPlaceholder')}
              rows={2}
              maxLength={200}
              className="min-h-[56px] flex-1 resize-none bg-transparent pb-3 text-[15px] font-medium outline-none placeholder:font-normal placeholder:text-muted"
            />
          </div>

          <LocationField value={coords} onChange={setCoords} onError={setError} />

          {error && <p className="rounded-2xl bg-rose-50 px-4 py-3 text-[13.5px] font-medium text-rose-600">{error}</p>}
        </div>

        <div className="shrink-0 border-t border-line bg-white px-5 pt-3" style={{ paddingBottom: 'max(14px, env(safe-area-inset-bottom))' }}>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={save}
            className="h-14 w-full rounded-2xl bg-brand text-[15.5px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(79,70,229,0.7)]"
          >
            {t('common.save')}
          </motion.button>
        </div>
      </motion.div>
    </>
  );
}
