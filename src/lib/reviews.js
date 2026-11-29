import { supabase } from "./supabase";

export async function fetchReviews(productId) {
  if (!productId) return [];
  const { data, error } = await supabase
    .from("reviews")
    .select("id, user_id, user_name, rating, comment, created_at")
    .eq("product_id", Number(productId))
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function addReview({ productId, userId, userName, rating, comment }) {
  if (!userId) throw new Error("You need to sign in to review a product");

  const { data, error } = await supabase
    .from("reviews")
    .upsert(
      {
        product_id: Number(productId),
        user_id: userId,
        user_name: userName || "Anonymous",
        rating: Number(rating),
        comment,
      },
      { onConflict: "product_id,user_id" },
    )
    .select("id, user_id, user_name, rating, comment, created_at")
    .single();
  if (error) throw error;
  return data;
}
