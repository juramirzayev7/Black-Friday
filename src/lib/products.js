import { supabase, storageUrl, toNumber } from "./supabase";

const PRODUCT_COLUMNS = `
  id, name, description, price, old_price, category_slug,
  image_path, images, brand, sku, rating, review_count, stock,
  tags, is_featured, is_deal, created_at,
  categories ( name )
`;

/** DB row -> shape the components use (image is a ready-to-render URL) */
export function mapProduct(row) {
  if (!row) return null;
  const images = (row.images ?? []).filter(Boolean);
  const imagePath = row.image_path ?? images[0] ?? null;
  return {
    id: row.id,
    name: row.name,
    description: row.description ?? "",
    price: toNumber(row.price),
    oldPrice: row.old_price === null || row.old_price === undefined
      ? null
      : toNumber(row.old_price),
    categorySlug: row.category_slug ?? "",
    category: row.categories?.name ?? row.category_slug ?? "",
    image: storageUrl(imagePath),
    images: (images.length ? images : imagePath ? [imagePath] : []).map(storageUrl),
    brand: row.brand ?? "",
    sku: row.sku ?? "",
    rating: toNumber(row.rating),
    reviewCount: toNumber(row.review_count),
    stock: toNumber(row.stock),
    tags: row.tags ?? [],
    isFeatured: Boolean(row.is_featured),
    isDeal: Boolean(row.is_deal),
    createdAt: row.created_at,
  };
}

export function mapCategory(row) {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    icon: row.icon ?? "",
    image: storageUrl(row.image_path),
    position: toNumber(row.position),
  };
}

const unwrap = (result) => {
  if (result.error) throw result.error;
  return result.data ?? [];
};

// ---------------- categories ----------------

export async function fetchCategories() {
  const rows = unwrap(
    await supabase
      .from("categories")
      .select("*")
      .order("position", { ascending: true }),
  );
  return rows.map(mapCategory);
}

/** category name/slug + product count, for the Shop sidebar grid */
export async function fetchCategoriesWithCounts() {
  const [categories, { data: counts, error }] = await Promise.all([
    fetchCategories(),
    supabase.from("products").select("category_slug"),
  ]);
  if (error) throw error;

  const tally = new Map();
  for (const p of counts ?? []) {
    if (!p.category_slug) continue;
    tally.set(p.category_slug, (tally.get(p.category_slug) ?? 0) + 1);
  }

  return categories.map((c) => ({ ...c, count: tally.get(c.slug) ?? 0 }));
}

// ---------------- products ----------------

/**
 * @param {object}  opts
 * @param {string}  [opts.search]     free text over name/description
 * @param {string}  [opts.category]   category SLUG
 * @param {string[]} [opts.tags]      must contain all of these tags
 * @param {string}  [opts.list]       product_list slug
 * @param {number}  [opts.limit]
 * @param {string}  [opts.sort]       'new' | 'price_asc' | 'price_desc' | 'rating'
 */
export async function fetchProducts(opts = {}) {
  const { search, category, tags, list, limit, sort = "new" } = opts;

  // a curated list has its own order and ignores the category/tags filters
  if (list) return fetchProductsByList(list, { search });

  let query = supabase
    .from("products")
    .select(PRODUCT_COLUMNS)
    .limit(limit ?? 300);

  if (category) query = query.eq("category_slug", category);
  if (tags?.length) query = query.contains("tags", tags);
  if (search) {
    const needle = `%${search.replace(/[%,()*_]/g, " ").trim()}%`;
    if (needle !== "%%")
      query = query.or(`name.ilike.${needle},description.ilike.${needle}`);
  }

  const order = {
    new: { column: "created_at", ascending: false },
    price_asc: { column: "price", ascending: true },
    price_desc: { column: "price", ascending: false },
    rating: { column: "rating", ascending: false },
  }[sort] ?? { column: "created_at", ascending: false };

  query = query.order(order.column, { ascending: order.ascending });

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []).map(mapProduct);
}

async function fetchProductsByList(listSlug, { search } = {}) {
  const { data, error } = await supabase
    .from("product_list_items")
    .select("position, products ( * , categories ( name ))")
    .eq("product_lists.slug", listSlug)
    .order("position", { ascending: true });
  if (error) throw error;

  let list = (data ?? [])
    .sort((a, b) => a.position - b.position)
    .map((item) => mapProduct(item.products))
    .filter(Boolean);

  if (search) {
    const needle = search.toLowerCase();
    list = list.filter((p) => p.name.toLowerCase().includes(needle));
  }
  return list;
}

export async function fetchProductById(id) {
  const idNum = Number(id);
  if (!Number.isFinite(idNum)) return null;
  const rows = unwrap(
    await supabase
      .from("products")
      .select(PRODUCT_COLUMNS)
      .eq("id", idNum)
      .limit(1),
  );
  return rows[0] ? mapProduct(rows[0]) : null;
}

export async function fetchProductsByIds(ids) {
  const numeric = (ids ?? []).map(Number).filter(Number.isFinite);
  if (!numeric.length) return [];
  const rows = unwrap(
    await supabase
      .from("products")
      .select(PRODUCT_COLUMNS)
      .in("id", numeric),
  );
  const byId = new Map(rows.map((r) => [r.id, mapProduct(r)]));
  return numeric.map((id) => byId.get(id)).filter(Boolean);
}

/** is_deal = true, most discounted first */
export async function fetchDeals() {
  const rows = unwrap(
    await supabase
      .from("products")
      .select(PRODUCT_COLUMNS)
      .eq("is_deal", true),
  );
  return rows.map(mapProduct);
}

export async function fetchFeatured() {
  const rows = unwrap(
    await supabase
      .from("products")
      .select(PRODUCT_COLUMNS)
      .eq("is_featured", true)
      .order("id", { ascending: true }),
  );
  return rows.map(mapProduct);
}

export async function fetchHomeProductLists() {
  const { data, error } = await supabase
    .from("product_lists")
    .select(
      "id, slug, title, product_list_items ( position, products ( * , categories ( name )))",
    )
    .order("position", { ascending: true });
  if (error) throw error;

  return (data ?? []).map((list) => ({
    id: list.id,
    slug: list.slug,
    title: list.title,
    products: (list.product_list_items ?? [])
      .sort((a, b) => a.position - b.position)
      .map((item) => mapProduct(item.products))
      .filter(Boolean),
  }));
}
