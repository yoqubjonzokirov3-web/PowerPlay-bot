'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, ExternalLink, Home, MapPin, Plus, Trash2 } from 'lucide-react';
import { mapOpenUrl } from '@/components/features/location/LocationField';
import { haptic, openLink } from '@/hooks/useTelegram';
import type { SavedAddress } from '@/lib/types';
import { useAddressStore } from '@/store/addressStore';
import { useT } from '@/store/langStore';
import { useUiStore } from '@/store/uiStore';
import AddressSheet from './AddressSheet';

/** Profil: foydalanuvchi saqlagan yetkazib berish manzillari */
export default function SavedAddresses() {
  const t = useT();
  const addresses = useAddressStore((s) => s.addresses);
  const [adding, setAdding] = useState(false);

  const iconFor = (a: SavedAddress) => {
    if (a.label === t('addr.home') || /^(uy|дом)$/i.test(a.label)) return Home;
    if (a.label === t('addr.work') || /^(ish|работа)$/i.test(a.label)) return Briefcase;
    return MapPin;
  };

  const remove = (id: string) => {
    haptic.medium();
    useAddressStore.getState().remove(id);
    useUiStore.getState().showToast(t('addr.deleted'));
  };

  return (
    <section className="mt-7 px-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="min-w-0 truncate text-[18px] font-extrabold tracking-[-0.02em]">{t('addr.title')}</h2>
        <button
          onClick={() => {
            haptic.light();
            setAdding(true);
          }}
          className="flex h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-brand-50 px-3 text-[13px] font-semibold text-brand"
        >
          <Plus size={16} strokeWidth={2.4} /> {t('addr.add')}
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="mt-4 flex flex-col items-center rounded-[24px] bg-soft px-6 py-8 text-center">
          <MapPin size={28} className="text-muted" strokeWidth={1.6} />
          <p className="mt-3 text-[15px] font-semibold">{t('addr.empty.title')}</p>
          <p className="mt-1 text-[13px] text-muted">{t('addr.empty.text')}</p>
        </div>
      ) : (
        <div className="mt-4 overflow-hidden rounded-[24px] bg-soft">
          <AnimatePresence initial={false}>
            {addresses.map((a, i) => {
              const Icon = iconFor(a);
              const hasCoords = a.lat !== null && a.lng !== null;
              return (
                <motion.div
                  key={a.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`flex items-center gap-3 px-4 py-3.5 ${i > 0 ? 'border-t border-line' : ''}`}
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-brand shadow-sm">
                    <Icon size={18} strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[14.5px] font-semibold">{a.label || t('addr.default')}</p>
                    <p className="line-clamp-2 text-[12.5px] leading-snug text-muted">
                      {a.address || `${a.lat?.toFixed(5)}, ${a.lng?.toFixed(5)}`}
                    </p>
                    {hasCoords && (
                      <button
                        onClick={() => openLink(mapOpenUrl({ lat: a.lat!, lng: a.lng! }))}
                        className="mt-1 flex items-center gap-1 text-[12px] font-semibold text-brand"
                      >
                        {t('loc.openMap')} <ExternalLink size={12} />
                      </button>
                    )}
                  </div>
                  <button
                    onClick={() => remove(a.id)}
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-danger shadow-sm"
                    aria-label={t('common.delete')}
                  >
                    <Trash2 size={16} />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      <AddressSheet open={adding} onClose={() => setAdding(false)} />
    </section>
  );
}
