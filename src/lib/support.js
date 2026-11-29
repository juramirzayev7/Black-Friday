import { supabase } from "./supabase";

export async function fetchFaqs() {
  const { data, error } = await supabase
    .from("faqs")
    .select("id, question, answer, position")
    .order("position", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function sendSupportMessage({ userId, name, email, message }) {
  const { error } = await supabase.from("support_messages").insert({
    user_id: userId ?? null,
    name,
    email,
    message,
  });
  if (error) throw error;
}

export async function subscribeToNewsletter(email) {
  const clean = String(email ?? "").trim().toLowerCase();
  if (!clean) throw new Error("Email is required");

  const { error } = await supabase
    .from("newsletter_subscribers")
    .upsert({ email: clean }, { onConflict: "email", ignoreDuplicates: true });
  if (error) throw error;
  return clean;
}
