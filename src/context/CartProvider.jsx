import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import {
  addServerCartItem,
  clearServerCart,
  fetchServerCart,
  removeServerCartItem,
  setServerCartQuantity,
} from "../lib/cart";
import { fetchProductsByIds } from "../lib/products";
import { cartTotals } from "../lib/pricing";
import { LOCAL_KEYS, readLocal, writeLocal } from "../lib/storage";
import { toNumber } from "../lib/supabase";
import { useAsync } from "../hooks/useAsync";
import { useAuth } from "./auth-context";
import { CartContext } from "./cart-context";
import { useToast } from "./toast-context";

const sameLine = (a, b) => a.productId === b.productId && (a.variant ?? "") === (b.variant ?? "");

export function CartProvider({ children }) {
  const { user } = useAuth();
  const toast = useToast();
  const userId = user?.id ?? null;

  // `scope` is the account these entries belong to; null means "guest".
  const [cart, setCart] = useState(() => ({
    scope: null,
    entries: readLocal(LOCAL_KEYS.cart, []),
    loaded: true,
    error: null,
  }));

  // Signing in/out swaps the cart source; do it while rendering so the effect
  // below only ever has to deal with the authenticated branch. Entries are kept
  // on screen either way, so signing out does not appear to empty the cart.
  if (cart.scope !== userId) {
    setCart({ scope: userId, entries: cart.entries, loaded: !userId, error: null });
  }

  useEffect(() => {
    if (!userId) return undefined;
    let cancelled = false;

    (async () => {
      try {
        // fold whatever the guest saved in this browser into the account
        const guest = readLocal(LOCAL_KEYS.cart, []);
        for (const item of guest) {
          try {
            await addServerCartItem(userId, item.id, item.quantity ?? 1, item.variant);
          } catch {
            /* ignore individual failures */
          }
        }
        if (guest.length) writeLocal(LOCAL_KEYS.cart, []);

        const rows = await fetchServerCart(userId);
        if (cancelled) return;

        setCart({
          scope: userId,
          entries: rows
            .filter((r) => r.products)
            .map((r) => ({
              productId: r.products.id,
              quantity: r.quantity ?? 1,
              variant: r.variant ?? null,
            })),
          loaded: true,
          error: null,
        });
      } catch (error) {
        if (cancelled) return;
        // keep the local entries so the shopper does not silently lose the cart
        setCart((s) => ({ ...s, loaded: true, error }));
        toast.error(error);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [userId, toast]);

  // Mirror the cart into localStorage, but only while the user is a genuine
  // guest. Writing on the way out of a session would resurrect items the merge
  // already uploaded, and the next sign-in would add them a second time — so
  // this is skipped for exactly one render after signing out, and then resumes.
  const skipMirror = useRef(false);
  useEffect(() => {
    if (userId) {
      skipMirror.current = true;
      return;
    }
    if (skipMirror.current) {
      skipMirror.current = false;
      return;
    }
    writeLocal(LOCAL_KEYS.cart, cart.entries);
  }, [userId, cart.entries, skipMirror]);

  const entries = cart.entries;

  const productIds = useMemo(
    () => [...new Set(entries.map((e) => e.productId).filter(Number.isFinite))],
    [entries],
  );
  const products = useAsync(() => fetchProductsByIds(productIds), [productIds], {
    enabled: productIds.length > 0,
  });
  const productsById = useMemo(
    () => Object.fromEntries((products.data ?? []).map((p) => [p.id, p])),
    [products.data],
  );

  // ---- actions ----
  const addItem = useCallback(
    async (product, quantity = 1, variant = null) => {
      const productId = Number(product?.id ?? product);
      if (!Number.isFinite(productId)) return;
      const qty = Math.max(1, Number(quantity) || 1);
      const line = { productId, quantity: qty, variant: variant || null };

      setCart((s) => {
        const found = s.entries.find((e) => sameLine(e, line));
        const entries = found
          ? s.entries.map((e) => (sameLine(e, line) ? { ...e, quantity: e.quantity + qty } : e))
          : [line, ...s.entries];
        return { ...s, entries };
      });

      // awaited, and reported: "move all to cart" removes the wishlist row only
      // after this succeeds, so nothing is lost when the write fails
      if (userId) await addServerCartItem(userId, productId, qty, variant);
    },
    [userId],
  );

  const setQuantity = useCallback(
    async (productId, quantity, variant = null) => {
      const id = Number(productId);
      const qty = Math.max(0, Number(quantity) || 0);
      const line = { productId: id, variant: variant ?? null };

      setCart((s) => ({
        ...s,
        entries:
          qty === 0
            ? s.entries.filter((e) => !sameLine(e, line))
            : s.entries.map((e) => (sameLine(e, line) ? { ...e, quantity: qty } : e)),
      }));

      if (userId) await setServerCartQuantity(userId, id, qty, variant);
    },
    [userId],
  );

  const removeItem = useCallback(
    async (productId, variant = null) => {
      const id = Number(productId);
      const line = { productId: id, variant: variant ?? null };
      setCart((s) => ({
        ...s,
        entries: s.entries.filter((e) => !sameLine(e, line)),
      }));
      if (userId) await removeServerCartItem(userId, id, variant);
    },
    [userId],
  );

  const clear = useCallback(async () => {
    setCart((s) => ({ ...s, entries: [] }));
    writeLocal(LOCAL_KEYS.cart, []);
    if (userId) await clearServerCart(userId);
  }, [userId]);

  // ---- derived ----
  const items = useMemo(
    () =>
      entries
        .map((e) => {
          const product = productsById[e.productId];
          return product ? { ...product, quantity: e.quantity, variant: e.variant } : null;
        })
        .filter(Boolean),
    [entries, productsById],
  );

  const count = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const totals = useMemo(() => cartTotals(items), [items]);

  const value = useMemo(
    () => ({
      items,
      count,
      loading: (Boolean(userId) && !cart.loaded) || products.loading,
      error: cart.error ?? products.error,
      isGuest: !userId,
      addItem,
      removeItem,
      setQuantity,
      clear,
      totals,
    }),
    [
      items,
      count,
      userId,
      cart.loaded,
      cart.error,
      products.loading,
      products.error,
      addItem,
      removeItem,
      setQuantity,
      clear,
      totals,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
