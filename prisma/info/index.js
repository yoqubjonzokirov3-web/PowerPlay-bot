// Barcha mahsulotlarning tavsif va xususiyatlari (uz + ru), kalit — katalogdagi slug.
// Ma'lumotlar ishlab chiqaruvchilarning rasmiy sahifalaridan olingan. Matn o'zgarsa: npm run db:sync-catalog
import earbuds from './earbuds.js';
import headphones, { speakers } from './headphones.js';
import watches from './watches.js';
import { bands, rings, chargers, powerbanks, cables, mics, gadgets } from './other.js';

export const INFO = { ...earbuds, ...headphones, ...speakers, ...watches, ...bands, ...rings, ...chargers, ...powerbanks, ...cables, ...mics, ...gadgets };
