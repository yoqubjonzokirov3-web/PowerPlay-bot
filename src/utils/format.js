export const escapeHtml = (s) => String(s ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

export const prettyPhone = (p) => String(p ?? '').replace(/^\+998(\d{2})(\d{3})(\d{2})(\d{2})$/, '+998 $1 $2 $3 $4');

/** 140 → $140, 99.5 → $99.50 */
export const usd = (value) => {
  const cents = Math.round(Number(value) * 100);
  return `$${cents % 100 === 0 ? cents / 100 : (cents / 100).toFixed(2)}`;
};

/** 1690000 → "1 690 000" */
export const groupDigits = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/** 8600123412341234 → "8600 1234 1234 1234" */
export const prettyCard = (n) => String(n).replace(/(\d{4})(?=\d)/g, '$1 ');
