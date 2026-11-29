import { toNumber } from "./money";

/**
 * Order maths lives here so the cart, the wishlist and the checkout summary
 * cannot drift apart. `place_order()` in supabase/schema.sql recomputes all of
 * this server-side and is the authority — these constants must stay in sync
 * with the SQL function (FREE_SHIPPING_THRESHOLD / SHIPPING_FEE / gift wrap).
 */
export const GIFT_WRAP_FEE = 10.9;
export const FREE_SHIPPING_THRESHOLD = 500;
export const SHIPPING_FEE = 19;
export const TAX_RATE = 0;

/**
 * @param {Array<{price:number, oldPrice?:number|null, quantity:number}>} items
 * @param {{giftWrap?:boolean}} [opts]
 */
export function cartTotals(items, { giftWrap = false } = {}) {
  const lines = items ?? [];

  const subtotal = lines.reduce(
    (sum, i) => sum + toNumber(i.price) * (i.quantity ?? 1),
    0,
  );

  // what the same basket would have cost at the old prices — shown as
  // "you save", never subtracted from the total
  const savings = lines.reduce((sum, i) => {
    const was = toNumber(i.oldPrice);
    const now = toNumber(i.price);
    if (!was || was <= now) return sum;
    return sum + (was - now) * (i.quantity ?? 1);
  }, 0);

  const shipping =
    lines.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

  const giftWrapFee = giftWrap ? GIFT_WRAP_FEE : 0;
  const tax = 0;
  const total = subtotal + shipping + giftWrapFee + tax;

  return { subtotal, savings, shipping, giftWrap: giftWrapFee, tax, total };
}

/** How much more is needed to reach free shipping (0 once it is reached). */
export function freeShippingGap(subtotal) {
  if (subtotal <= 0) return FREE_SHIPPING_THRESHOLD;
  return Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
}
