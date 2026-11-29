import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { fetchProductsByIds } from "../lib/products";
import { LOCAL_KEYS, readLocal, writeLocal } from "../lib/storage";
import { toNumber } from "../lib/supabase";
import {
  addWishlistItem,
  fetchWishlist,
  removeWishlistItem,
} from "../lib/wishlist";
import { useAsync } from "../hooks/useAsync";
import { useAuth } from "./auth-context";
import { useToast } from "./toast-context";
import { WishlistContext } from "./wishlist-context";

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const toast = useToast();
  const userId = user?.id ?? null;

  const [list, setList] = useState(() => ({
    scope: null,
    productIds: readLocal(LOCAL_KEYS.wishlist, []),
    loaded: true,
    error: null,
  }));

  if (list.scope !== userId) {
    setList({ scope: userId, productIds: list.productIds, loaded: !userId, error: null });
  }

  useEffect(() => {
    if (!userId) return undefined;
    let cancelled = false;

    (async () => {
      try {
        const guest = readLocal(LOCAL_KEYS.wishlist, []);
        for (const id of guest) {
          try {
            await addWishlistItem(userId, id);
          } catch {
            /* ignore individual failures */
          }
        }
        if (guest.length) writeLocal(LOCAL_KEYS.wishlist, []);

        const rows = await fetchWishlist(userId);
        if (cancelled) return;

        setList({
          scope: userId,
          productIds: rows.map((r) => r.product_id),
          loaded: true,
          error: null,
        });
      } catch (error) {
        if (cancelled) return;
        setList((s) => ({ ...s, loaded: true, error }));
        toast.error(error);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [userId, toast]);

  // Guest-only mirror; see the note in CartProvider for why one render after
  // signing out is skipped — the old code never reset the flag, so guest
  // changes were dropped for the rest of the session.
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
    writeLocal(LOCAL_KEYS.wishlist, list.productIds);
  }, [userId, list.productIds]);

  const productIds = list.productIds;
  const products = useAsync(() => fetchProductsByIds(productIds), [productIds], {
    enabled: productIds.length > 0,
  });
  const productsById = useMemo(
    () => Object.fromEntries((products.data ?? []).map((p) => [p.id, p])),
    [products.data],
  );

  const has = useCallback(
    (product) => productIds.includes(Number(product?.id ?? product)),
    [productIds],
  );

  const toggle = useCallback(
    async (product) => {
      const id = Number(product?.id ?? product);
      if (!Number.isFinite(id)) return;
      const already = productIds.includes(id);

      setList((s) => ({
        ...s,
        productIds: already
          ? s.productIds.filter((x) => x !== id)
          : [id, ...s.productIds],
      }));

      if (userId) {
        if (already) await removeWishlistItem(userId, id);
        else await addWishlistItem(userId, id);
      }
    },
    [productIds, userId],
  );

  const remove = useCallback(
    async (product) => {
      const id = Number(product?.id ?? product);
      setList((s) => ({
        ...s,
        productIds: s.productIds.filter((x) => x !== id),
      }));
      if (userId) await removeWishlistItem(userId, id);
    },
    [userId],
  );

  const items = useMemo(
    () => productIds.map((id) => productsById[id]).filter(Boolean),
    [productIds, productsById],
  );

  const totals = useMemo(() => {
    const price = items.reduce((sum, i) => sum + toNumber(i.price), 0);
    const savings = items.reduce((sum, i) => {
      const was = toNumber(i.oldPrice);
      const now = toNumber(i.price);
      if (!was || was <= now) return sum;
      return sum + (was - now);
    }, 0);
    return { price, savings };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      count: productIds.length,
      loading: (Boolean(userId) && !list.loaded) || products.loading,
      error: list.error ?? products.error,
      isGuest: !userId,
      has,
      toggle,
      remove,
      totals,
    }),
    [items, productIds, userId, list.loaded, list.error, products.loading, products.error, has, toggle, remove, totals],
  );

  return (
    <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
  );
}
