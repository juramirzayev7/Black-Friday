import { supabase } from "./supabase";

/**
 * Places the order through the place_order() SQL function, so prices and
 * totals are computed server-side from the products table.
 */
export async function placeOrder({
  items,
  email,
  fullName,
  phone,
  address,
  city,
  note,
  giftWrap,
}) {
  const { data, error } = await supabase.rpc("place_order", {
    p_items: items.map((i) => ({
      product_id: Number(i.id),
      quantity: Number(i.quantity ?? 1),
      variant: i.variant || null,
    })),
    p_email: email,
    p_full_name: fullName || null,
    p_phone: phone || null,
    p_address: address || null,
    p_city: city || null,
    p_note: note || null,
    p_gift_wrap: Boolean(giftWrap),
  });
  if (error) throw error;
  return data;
}

export async function fetchOrders(userId) {
  if (!userId) return [];
  const { data, error } = await supabase
    .from("orders")
    .select(
      "id, status, subtotal, shipping, gift_wrap, total, created_at, full_name, email, tracking_number, city, address, phone, note",
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function fetchOrderItems(orderId) {
  if (!orderId) return [];
  const { data, error } = await supabase
    .from("order_items")
    .select("id, product_id, product_name, variant, unit_price, quantity")
    .eq("order_id", orderId);
  if (error) throw error;
  return data ?? [];
}

/** Buyer cancels their own pending order; place_order's stock is given back. */
export async function cancelOrder(orderId) {
  const { data, error } = await supabase.rpc("cancel_order", {
    p_order_id: Number(orderId),
  });
  if (error) throw error;
  return data;
}
