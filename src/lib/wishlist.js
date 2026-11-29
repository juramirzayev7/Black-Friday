import { supabase } from "./supabase";

const WISHLIST_SELECT = `
  id, product_id, created_at,
  products ( * , categories ( name ))
`;

export async function fetchWishlist(userId) {
  if (!userId) return [];
  const { data, error } = await supabase
    .from("wishlist_items")
    .select(WISHLIST_SELECT)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function addWishlistItem(userId, productId) {
  if (!userId) throw new Error("Not signed in");
  const { data, error } = await supabase
    .from("wishlist_items")
    .upsert(
      { user_id: userId, product_id: productId },
      { onConflict: "user_id,product_id", ignoreDuplicates: true },
    )
    .select(WISHLIST_SELECT)
    .single();
  if (error) throw error;
  return data;
}

export async function removeWishlistItem(userId, productId) {
  if (!userId) throw new Error("Not signed in");
  const { error } = await supabase
    .from("wishlist_items")
    .delete()
    .eq("user_id", userId)
    .eq("product_id", productId);
  if (error) throw error;
}
