// =============================================================
//  Supabase seed script
//
//  1. reads .env (VITE_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY)
//  2. builds every row, which registers the images each one needs
//  3. uploads those images to Supabase Storage
//  4. clears + re-inserts the catalogue (categories, products,
//     product_lists, product_list_items, blog_posts, faqs)
//
//  Usage:  npm run seed
// =============================================================

import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { createClient } from "@supabase/supabase-js";

import {
  categories,
  products,
  productLists,
  blogPosts,
  faqs,
} from "./catalog.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const ASSETS = path.join(ROOT, "src", "assets");

// ---------- tiny .env loader (no dependency needed) ----------
async function loadEnv() {
  const envPath = path.join(ROOT, ".env");
  if (!existsSync(envPath)) return;
  const raw = await readFile(envPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const eq = t.indexOf("=");
    if (eq === -1) continue;
    const key = t.slice(0, eq).trim();
    let val = t.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env)) process.env[key] = val;
  }
}

const slugifyFile = (file) =>
  file
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const mimeOf = (file) => {
  const ext = path.extname(file).toLowerCase();
  return (
    {
      ".svg": "image/svg+xml",
      ".png": "image/png",
      ".jpg": "image/jpeg",
      ".jpeg": "image/jpeg",
      ".webp": "image/webp",
      ".gif": "image/gif",
    }[ext] ?? "application/octet-stream"
  );
};

const bar = (done, total, label) => {
  const width = 32;
  const filled = Math.round((done / total) * width);
  process.stdout.write(
    `\r  ${label} [${"#".repeat(filled)}${"-".repeat(width - filled)}] ${done}/${total}`
  );
};

function fail(msg, hint) {
  console.error(`\n\n  ERROR: ${msg}\n`);
  if (hint) console.error(`  ${hint}\n`);
  process.exit(1);
}

// ---------- main ----------
await loadEnv();

const url = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
const serviceKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_SERVICE_ROLE_KEY;

if (!url) fail("VITE_SUPABASE_URL is not set.", "Add it to your .env file.");
if (!serviceKey)
  fail(
    "SUPABASE_SERVICE_ROLE_KEY is not set.",
    "Supabase Dashboard > Settings > API Keys > service_role (the secret one, not anon)."
  );

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

console.log(`\n  Target: ${url}\n`);

// ---- 1. build every row first -----------------------------------------
// register() collects the assets each row needs, so all rows must be built
// before the upload loop runs, otherwise nothing would be uploaded.
const wanted = new Map(); // "bucket/folder/file" -> local file
const register = (bucket, folder, file) => {
  if (!file) return null;
  const ext = path.extname(file).slice(1).toLowerCase();
  const target = `${bucket}/${folder}/${slugifyFile(file)}.${ext}`;
  wanted.set(target, path.join(ASSETS, file));
  return target;
};

const categoryRows = categories.map((c, i) => ({
  slug: c.slug,
  name: c.name,
  icon: c.icon,
  image_path: register("category-images", "categories", c.asset),
  position: i,
}));

const productRows = products.map((p) => {
  const image = register("product-images", "products", p.asset);
  return {
    name: p.name,
    description: p.description,
    price: p.price,
    old_price: p.old_price,
    category_slug: p.category_slug,
    image_path: image,
    images: image ? [image] : [],
    brand: p.brand ?? null,
    sku: p.sku ?? null,
    rating: p.rating ?? 0,
    review_count: p.review_count ?? 0,
    // keeps the trigger's sum/count math consistent with the curated rating
    rating_sum: (p.rating ?? 0) * (p.review_count ?? 0),
    stock: p.stock ?? 0,
    tags: p.tags ?? [],
    is_featured: p.is_featured ?? false,
    is_deal: p.is_deal ?? false,
  };
});

const listRows = productLists.map((l, i) => ({
  slug: l.slug,
  title: l.title,
  position: i,
}));

const blogRows = blogPosts.map((b) => ({
  slug: b.slug,
  title: b.title,
  excerpt: b.excerpt,
  body: b.body,
  author: b.author,
  image_path: register("blog-images", "posts", b.asset),
  comments_count: b.comments_count,
  published_at: b.published_at,
}));

const faqRows = faqs.map((f, i) => ({ ...f, position: i }));

// ---- 2. upload images -------------------------------------------------
console.log(`\n  Uploading ${wanted.size} images to Storage...`);
const uploaded = new Map();
let done = 0;
for (const [target, localFile] of wanted) {
  if (!existsSync(localFile)) {
    console.warn(`\n  ! missing asset: ${localFile} — skipped`);
    continue;
  }
  const { error } = await supabase.storage.from(target.split("/")[0]).upload(
    target,
    await readFile(localFile),
    { contentType: mimeOf(localFile), upsert: true }
  );
  if (error) fail(`storage upload failed for ${target}: ${error.message}`);
  uploaded.set(target, true);
  bar(++done, wanted.size, "storage");
}
if (uploaded.size === 0) fail("no images were uploaded");
console.log(`\n  ✓ ${uploaded.size} files in Storage\n`);

// ---- 3. reset catalogue ----------------------------------------------
console.log("  Resetting catalogue tables...");
const TABLES = [
  "product_list_items",
  "product_lists",
  "reviews",
  "wishlist_items",
  "cart_items",
  "order_items",
  "orders",
  "products",
  "categories",
  "blog_posts",
  "faqs",
];
for (const t of TABLES) {
  const { error } = await supabase.from(t).delete().neq("id", -1);
  if (error) {
    fail(
      `could not clear ${t}: ${error.message}`,
      "Did you run supabase/schema.sql in the SQL Editor first?"
    );
  }
}
console.log("  ✓ tables cleared");

// ---- 4. insert --------------------------------------------------------
{
  const { data, error } = await supabase
    .from("categories")
    .insert(categoryRows)
    .select("id, slug");
  if (error) fail(`categories insert failed: ${error.message}`);
  console.log(`  ✓ ${data.length} categories`);
}

const productIdByKey = new Map();
{
  const { data, error } = await supabase
    .from("products")
    .insert(productRows)
    .select("id, name");
  if (error) fail(`products insert failed: ${error.message}`);

  // map by name rather than row order, which Postgres does not promise
  const idByName = new Map(data.map((row) => [row.name, row.id]));
  for (const p of products) {
    const id = idByName.get(p.name);
    if (!id) fail(`could not resolve id for product "${p.name}"`);
    productIdByKey.set(p.key, id);
  }
  console.log(`  ✓ ${data.length} products`);
}

{
  const { data: lists, error } = await supabase
    .from("product_lists")
    .insert(listRows)
    .select("id, slug");
  if (error) fail(`product_lists insert failed: ${error.message}`);

  const listIdBySlug = new Map(lists.map((l) => [l.slug, l.id]));
  const itemRows = [];
  for (const l of productLists) {
    l.keys.forEach((key, pos) => {
      const productId = productIdByKey.get(key);
      if (!productId) {
        fail(`product list "${l.slug}" references unknown product key "${key}"`);
      }
      itemRows.push({
        list_id: listIdBySlug.get(l.slug),
        product_id: productId,
        position: pos,
      });
    });
  }
  const { error: itemErr } = await supabase
    .from("product_list_items")
    .insert(itemRows);
  if (itemErr) fail(`product_list_items insert failed: ${itemErr.message}`);
  console.log(`  ✓ ${lists.length} product lists, ${itemRows.length} placements`);
}

{
  const { error } = await supabase.from("blog_posts").insert(blogRows);
  if (error) fail(`blog_posts insert failed: ${error.message}`);
  console.log(`  ✓ ${blogRows.length} blog posts`);
}

{
  const { error } = await supabase.from("faqs").insert(faqRows);
  if (error) fail(`faqs insert failed: ${error.message}`);
  console.log(`  ✓ ${faqRows.length} faqs`);
}

// ---- 5. summary ------------------------------------------------------
console.log(`\n  Seed complete: ${uploaded.size} images, ${productRows.length} products.`);
console.log("  Start the app with: npm run dev\n");
