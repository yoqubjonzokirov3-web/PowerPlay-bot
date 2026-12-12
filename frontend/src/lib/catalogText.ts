import type { Lang } from './i18n';
import catalogRu from './catalog-ru.json';

// catalog-ru.json — `npm run db:sync-catalog` yaratadi (matnlar: prisma/info/). Qo'lda o'zgartirilmaydi.
const TEXT_RU: Record<string, string> = catalogRu;

/** Tavsif va xususiyatlarning ruschasi (o'zbekcha matn bo'yicha). Admin yozgan boshqa matn o'zgarishsiz ko'rsatiladi */
export const textLabel = (text: string, lang: Lang) => (lang === 'ru' ? TEXT_RU[text] ?? text : text);
