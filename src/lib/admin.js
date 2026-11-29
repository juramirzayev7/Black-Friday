import { supabase, toNumber } from "./supabase";
import { storageUrl } from "./supabase";

const unwrap = (result) => {
  if (result.error) throw result.error;
  return result.data ?? [];
};

// =============================================================
//  dashboard
// =============================================================

const countOf = async (table, build = (q) => q) => {
  const { count, error } = await build(
    supabase.from(table).select("*", { count: "exact", head: true }),
  );
  if (error) throw error;
  return count ?? 0;
};

export async function fetchDashboardStats() {
  const [
    products,
    categories,
    orders,
    pending,
    reviews,
    messages,
    openMessages,
    subscribers,
    customers,
    revenueRows,
    lowStock,
  ] = await Promise.all([
    countOf("products"),
    countOf("categories"),
    countOf("orders"),
    countOf("orders", (q) => q.eq("status", "pending")),
    countOf("reviews"),
    countOf("support_messages"),
    countOf("support_messages", (q) => q.eq("handled", false)),
    countOf("newsletter_subscribers"),
    // admins read every profile through profiles_admin_read
    countOf("profiles", (q) => q.eq("role", "user")),
    supabase
      .from("orders")
      .select("total, status")
      .not("status", "eq", "cancelled"),
    supabase
      .from("products")
      .select("id, name, stock")
      .lte("stock", 5)
      .order("stock", { ascending: true })
      .limit(8),
  ]);

  if (revenueRows.error) throw revenueRows.error;

  const revenue = (revenueRows.data ?? []).reduce(
    (sum, o) => sum + toNumber(o.total),
    0,
  );

  return {
    products,
    categories,
    orders,
    pending,
    reviews,
    messages,
    openMessages,
    subscribers,
    customers,
    revenue,
    lowStock: lowStock.data ?? [],
  };
}

// =============================================================
//  orders
// =============================================================

export async function fetchAllOrders({ status, search } = {}) {
  let query = supabase
    .from("orders")
    .select(
      "id, user_id, email, status, subtotal, shipping, gift_wrap, total, full_name, phone, address, city, note, tracking_number, created_at",
    )
    .order("created_at", { ascending: false })
    .limit(200);

  if (status && status !== "all") query = query.eq("status", status);
  if (search) {
    const needle = `%${search.replace(/[%,()*_]/g, " ").trim()}%`;
    if (needle !== "%%")
      query = query.or(`email.ilike.${needle},full_name.ilike.${needle},id.eq.${Number(search) || 0}`);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

/** Status + tracking number. RLS blocks this for non-admins; the RPC checks again. */
export async function setOrderStatus(orderId, status, trackingNumber) {
  const { data, error } = await supabase.rpc("admin_set_order_status", {
    p_order_id: Number(orderId),
    p_status: status,
    p_tracking_number: trackingNumber?.trim() || null,
  });
  if (error) throw error;
  return data;
}

// =============================================================
//  catalogue
// =============================================================

const PRODUCT_FIELDS =
  "id, name, description, price, old_price, category_slug, image_path, images, brand, sku, stock, tags, variants, is_featured, is_deal, rating, review_count, created_at";

export async function fetchAdminProducts({ search, category } = {}) {
  let query = supabase
    .from("products")
    .select(PRODUCT_FIELDS)
    .order("created_at", { ascending: false })
    .limit(200);

  if (category) query = query.eq("category_slug", category);
  if (search) {
    const needle = `%${search.replace(/[%,()*_]/g, " ").trim()}%`;
    if (needle !== "%%") query = query.or(`name.ilike.${needle},sku.ilike.${needle}`);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

const cleanProduct = (input) => {
  const row = {
    name: String(input.name ?? "").trim(),
    description: input.description?.trim() || null,
    price: toNumber(input.price),
    category_slug: input.category_slug || null,
    image_path: input.image_path || null,
    images: input.images ?? (input.image_path ? [input.image_path] : []),
    brand: input.brand?.trim() || null,
    sku: input.sku?.trim() || null,
    stock: Math.max(0, Math.trunc(toNumber(input.stock))),
    tags: Array.isArray(input.tags)
      ? input.tags
      : String(input.tags ?? "")
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
    variants: input.variants ?? {},
    is_featured: Boolean(input.is_featured),
    is_deal: Boolean(input.is_deal),
  };
  const old = toNumber(input.old_price);
  row.old_price = old > 0 ? old : null;
  return row;
};

export async function createProduct(input) {
  const row = cleanProduct(input);
  if (!row.name) throw new Error("Name is required");
  const { data, error } = await supabase
    .from("products")
    .insert(row)
    .select(PRODUCT_FIELDS)
    .single();
  if (error) throw error;
  return data;
}

export async function updateProduct(id, input) {
  const row = cleanProduct(input);
  if (!row.name) throw new Error("Name is required");
  const { data, error } = await supabase
    .from("products")
    .update(row)
    .eq("id", Number(id))
    .select(PRODUCT_FIELDS)
    .single();
  if (error) throw error;
  return data;
}

export async function deleteProduct(id) {
  const { error } = await supabase.from("products").delete().eq("id", Number(id));
  if (error) throw error;
}

const CATEGORY_FIELDS = "id, slug, name, icon, image_path, position";

export async function createCategory(input) {
  const row = {
    slug: String(input.slug ?? input.name ?? "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, ""),
    name: String(input.name ?? "").trim(),
    icon: input.icon?.trim() || null,
    image_path: input.image_path || null,
    position: Math.trunc(toNumber(input.position)),
  };
  if (!row.name || !row.slug) throw new Error("Name is required");
  const { data, error } = await supabase
    .from("categories")
    .insert(row)
    .select(CATEGORY_FIELDS)
    .single();
  if (error) throw error;
  return data;
}

export async function updateCategory(id, input) {
  const row = {
    name: String(input.name ?? "").trim(),
    icon: input.icon?.trim() || null,
    image_path: input.image_path || null,
    position: Math.trunc(toNumber(input.position)),
  };
  if (!row.name) throw new Error("Name is required");
  const { data, error } = await supabase
    .from("categories")
    .update(row)
    .eq("id", Number(id))
    .select(CATEGORY_FIELDS)
    .single();
  if (error) throw error;
  return data;
}

export async function deleteCategory(id) {
  const { error } = await supabase.from("categories").delete().eq("id", Number(id));
  if (error) throw error;
}

const BLOG_FIELDS = "id, slug, title, excerpt, body, author, image_path, comments_count, published_at";

export async function createPost(input) {
  const row = {
    slug: String(input.slug ?? input.title ?? "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, ""),
    title: String(input.title ?? "").trim(),
    excerpt: input.excerpt?.trim() || null,
    body: String(input.body ?? "").trim(),
    author: String(input.author ?? "").trim() || "Clicon",
    image_path: input.image_path || null,
    published_at: input.published_at || new Date().toISOString(),
  };
  if (!row.title || !row.body) throw new Error("Title and body are required");
  const { data, error } = await supabase
    .from("blog_posts")
    .insert(row)
    .select(BLOG_FIELDS)
    .single();
  if (error) throw error;
  return data;
}

export async function updatePost(id, input) {
  const row = {
    title: String(input.title ?? "").trim(),
    excerpt: input.excerpt?.trim() || null,
    body: String(input.body ?? "").trim(),
    author: String(input.author ?? "").trim() || "Clicon",
    image_path: input.image_path || null,
  };
  if (!row.title || !row.body) throw new Error("Title and body are required");
  const { data, error } = await supabase
    .from("blog_posts")
    .update(row)
    .eq("id", Number(id))
    .select(BLOG_FIELDS)
    .single();
  if (error) throw error;
  return data;
}

export async function deletePost(id) {
  const { error } = await supabase.from("blog_posts").delete().eq("id", Number(id));
  if (error) throw error;
}

// =============================================================
//  reviews / messages / subscribers / users
// =============================================================

export async function fetchAllReviews() {
  const { data, error } = await supabase
    .from("reviews")
    .select("id, product_id, user_id, user_name, rating, comment, created_at, products ( name )")
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) throw error;
  return data ?? [];
}

export async function deleteReview(id) {
  const { error } = await supabase.from("reviews").delete().eq("id", Number(id));
  if (error) throw error;
}

export async function fetchMessages() {
  const { data, error } = await supabase
    .from("support_messages")
    .select("id, user_id, name, email, message, handled, created_at")
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) throw error;
  return data ?? [];
}

export async function setMessageHandled(id, handled) {
  const { data, error } = await supabase
    .from("support_messages")
    .update({ handled: Boolean(handled) })
    .eq("id", Number(id))
    .select("id, handled")
    .single();
  if (error) throw error;
  return data;
}

export async function deleteMessage(id) {
  const { error } = await supabase.from("support_messages").delete().eq("id", Number(id));
  if (error) throw error;
}

export async function fetchSubscribers() {
  const { data, error } = await supabase
    .from("newsletter_subscribers")
    .select("id, email, created_at")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw error;
  return data ?? [];
}

export async function deleteSubscriber(id) {
  const { error } = await supabase
    .from("newsletter_subscribers")
    .delete()
    .eq("id", Number(id));
  if (error) throw error;
}

export async function fetchUsers() {
  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, email, phone, role, created_at")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw error;
  return data ?? [];
}

/** The profiles_admin_update policy is the only thing that makes this work. */
export async function setUserRole(userId, role) {
  if (role !== "user" && role !== "admin") throw new Error("Unknown role");
  const { data, error } = await supabase
    .from("profiles")
    .update({ role })
    .eq("id", userId)
    .select("id, full_name, email, role")
    .single();
  if (error) throw error;
  return data;
}

// =============================================================
//  faq
// =============================================================

export async function createFaq(input) {
  const { data, error } = await supabase
    .from("faqs")
    .insert({ question: input.question?.trim(), answer: input.answer?.trim() })
    .select("id, question, answer, position")
    .single();
  if (error) throw error;
  return data;
}

export async function deleteFaq(id) {
  const { error } = await supabase.from("faqs").delete().eq("id", Number(id));
  if (error) throw error;
}

export { unwrap, storageUrl };
