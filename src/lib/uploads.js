import { supabase } from "./supabase";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = ["image/png", "image/jpeg", "image/webp", "image/gif", "image/svg+xml"];

const extensionOf = (file) => {
  const fromName = file.name?.split(".").pop()?.toLowerCase();
  if (fromName && fromName.length <= 5 && /^[a-z0-9]+$/.test(fromName)) return fromName;
  return {
    "image/png": "png",
    "image/jpeg": "jpg",
    "image/webp": "webp",
    "image/gif": "gif",
    "image/svg+xml": "svg",
  }[file.type] ?? "png";
};

function assertOk(file) {
  if (!file) throw new Error("No file selected");
  if (!ALLOWED.includes(file.type))
    throw new Error("Only PNG, JPG, WEBP, GIF or SVG images are allowed");
  if (file.size > MAX_BYTES) throw new Error("The file is larger than 5 MB");
}

const safeName = (name) =>
  name
    .toLowerCase()
    .replace(/\.[a-z0-9]+$/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "image";

/**
 * Catalogue image (admin only — the storage policy allows authenticated users,
 * but the products table itself is admin-write, so this is only called there).
 * @returns the storage path to store in products.image_path
 */
export async function uploadProductImage(file) {
  assertOk(file);
  const path = `product-images/products/${safeName(file.name)}.${extensionOf(file)}`;
  const { error } = await supabase.storage
    .from("product-images")
    .upload(path, file, { contentType: file.type, upsert: true });
  if (error) throw error;
  return path;
}

/**
 * Avatar — the storage policy forces the first path segment to be the caller's
 * own uuid, so nobody can overwrite someone else's picture.
 * @returns the storage path to store in profiles.avatar_url
 */
export async function uploadAvatar(file, userId) {
  assertOk(file);
  if (!userId) throw new Error("You need to sign in first");
  const path = `avatars/${userId}/${Date.now()}-${safeName(file.name)}.${extensionOf(file)}`;
  const { error } = await supabase.storage
    .from("avatars")
    .upload(path, file, { contentType: file.type, upsert: true });
  if (error) throw error;
  return path;
}
