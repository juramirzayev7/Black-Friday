import { supabase, storageUrl } from "./supabase";

export function mapPost(row) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt ?? "",
    body: row.body,
    author: row.author,
    image: storageUrl(row.image_path),
    comments: row.comments_count ?? 0,
    publishedAt: row.published_at,
  };
}

const asDate = (value) => {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export function formatPostDate(row) {
  return asDate(row?.publishedAt ?? row?.published_at);
}

export async function fetchBlogPosts(limit) {
  let query = supabase
    .from("blog_posts")
    .select("*")
    .order("published_at", { ascending: false });
  if (limit) query = query.limit(limit);

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []).map(mapPost);
}
