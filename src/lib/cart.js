import { supabase } from "./supabase";

const CART_SELECT = `
  id, quantity, variant, created_at,
  products ( * , categories ( name))
`;

/** "" instead of null everywhere: the unique index coalesces null to ''. */
const line = (variant) => variant ?? "";

/** Cart rows for a user, newest first. Raw shape (joined product included). */
export async function fetchServerCart(userId) {
  if (!userId) return [];
  const { data, error } = await supabase
    .from("cart_items")
    .select(CART_SELECT)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function addServerCartItem(userId, productId, quantity = 1, variant = null) {
  if (!userId) throw new Error("Not signed in");
  const value = line(variant);

  // Read-modify-write rather than upsert: an upsert on the basket-line index
  // would *replace* the stored quantity instead of adding to it.
  const { data: existing, error: findErr } = await supabase
    .from("cart_items")
    .select("id, quantity")
    .eq("user_id", userId)
    .eq("product_id", productId)
    .eq("variant", value)
    .maybeSingle();
  if (findErr) throw findErr;

  if (existing) {
    const { data, error } = await supabase
      .from("cart_items")
      .update({ quantity: existing.quantity + quantity })
      .eq("id", existing.id)
      .select(CART_SELECT)
      .single();
    if (error) throw error;
    return data;
  }

  const { data, error } = await supabase
    .from("cart_items")
    .insert({ user_id: userId, product_id: productId, quantity, variant: value })
    .select(CART_SELECT)
    .single();
  if (error) throw error;
  return data;
}

export async function setServerCartQuantity(userId, productId, quantity, variant = null) {
  if (!userId) throw new Error("Not signed in");
  if (quantity <= 0) return removeServerCartItem(userId, productId, variant);

  const { data, error } = await supabase
    .from("cart_items")
    .update({ quantity })
    .eq("user_id", userId)
    .eq("product_id", productId)
    .eq("variant", line(variant))
    .select(CART_SELECT)
    .single();
  if (error) throw error;
  return data;
}

export async function removeServerCartItem(userId, productId, variant = null) {
  if (!userId) throw new Error("Not signed in");
  const { error } = await supabase
    .from("cart_items")
    .delete()
    .eq("user_id", userId)
    .eq("product_id", productId)
    .eq("variant", line(variant));
  if (error) throw error;
}

export async function clearServerCart(userId) {
  if (!userId) return;
  const { error } = await supabase.from("cart_items").delete().eq("user_id", userId);
  if (error) throw error;
}
