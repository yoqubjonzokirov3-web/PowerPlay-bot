'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CircleCheck, ExternalLink, LoaderCircle, LocateFixed, MapPin } from 'lucide-react';
import { getLocation, haptic, openLink } from '@/hooks/useTelegram';
import type { Lang } from '@/lib/i18n';
import { useLang, useT } from '@/store/langStore';

export interface Coords {
  lat: number;
  lng: number;
}

/** Xarita markazi joylashuv aniqlanmaguncha — Toshkent */
const TASHKENT = { lat: 41.2995, lng: 69.2401 };

export const mapEmbedUrl = (coords: Coords | null, lang: Lang) => {
  const { lat, lng } = coords ?? TASHKENT;
  const pin = coords ? `&pt=${lng},${lat},pm2rdm` : '';
  return `https://yandex.uz/map-widget/v1/?ll=${lng},${lat}&z=${coords ? 16 : 11}${pin}&lang=${lang === 'ru' ? 'ru_RU' : 'uz_UZ'}`;
};

export const mapOpenUrl = ({ lat, lng }: Coords) => `https://yandex.uz/maps/?pt=${lng},${lat}&z=17&l=map`;

interface LocationFieldProps {
  value: Coords | null;
  onChange: (coords: Coords) => void;
  onError: (message: string) => void;
}

/** "Joylashuvni aniqlash" tugmasi + doim ko'rinib turadigan xarita */
export default function LocationField({ value, onChange, onError }: LocationFieldProps) {
  const t = useT();
  const lang = useLang();
  const [locating, setLocating] = useState(false);

  const detect = async () => {
    onError('');
    setLocating(true);
    try {
      onChange(await getLocation());
      haptic.success();
    } catch (e) {
      onError((e as Error).message);
      haptic.error();
    } finally {
      setLocating(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-[20px] bg-soft ring-1 ring-line">
      <div className="relative h-[184px] bg-[#eef0f5]">
        <iframe
          key={mapEmbedUrl(value, lang)}
          src={mapEmbedUrl(value, lang)}
          title="Map"
          loading="lazy"
          className="pointer-events-none h-full w-full border-0"
        />
        <AnimatePresence>
          {!value && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 grid place-items-center bg-white/35 backdrop-blur-[1px]"
            >
              <span className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[12.5px] font-semibold text-ink/70 shadow">
                <MapPin size={14} className="text-brand" /> {t('loc.mapHint')}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        {value && (
          <button
            onClick={() => openLink(mapOpenUrl(value))}
            className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1.5 text-[12px] font-semibold text-ink shadow"
          >
            {t('loc.openMap')} <ExternalLink size={13} />
          </button>
        )}
      </div>

      <div className="p-2">
        {value && (
          <div className="flex items-start gap-2 px-2 pb-2 pt-1 text-emerald-700">
            <CircleCheck size={16} className="mt-[1px] shrink-0" />
            <span className="min-w-0">
              <span className="block text-[13px] font-semibold">{t('loc.detected')}</span>
              <span className="block text-[12px] tabular-nums text-emerald-700/70">
                {value.lat.toFixed(5)}, {value.lng.toFixed(5)}
              </span>
            </span>
          </div>
        )}
        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={detect}
          disabled={locating}
          className={`flex h-12 w-full items-center justify-center gap-2 rounded-2xl text-[14px] font-semibold transition-colors disabled:opacity-70 ${
            value ? 'bg-white text-ink shadow-sm' : 'bg-ink text-white'
          }`}
        >
          {locating ? <LoaderCircle size={17} className="animate-spin" /> : <LocateFixed size={17} />}
          {locating ? t('loc.detecting') : value ? t('loc.redetect') : t('loc.detect')}
        </motion.button>
      </div>
    </div>
  );
}
