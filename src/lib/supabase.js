import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(url && anonKey);

if (!isSupabaseConfigured) {
  console.error(
    "\n[supabase] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are missing.\n" +
      "           Copy .env.example to .env and fill in your project keys.\n",
  );
}

export const supabase = createClient(
  url ?? "http://localhost:54321",
  anonKey ?? "public-anon-key",
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
);

const PUBLIC_BASE = `${(url ?? "").replace(/\/$/, "")}/storage/v1/object/public`;

/** "product-images/products/x.svg" -> full public URL ("" stays "") */
export function storageUrl(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${PUBLIC_BASE}/${String(path).replace(/^\//, "")}`;
}

// money helpers used to live here; they are re-exported so the ~25 components
// that already import them from this module keep working.
export {
  CURRENCIES,
  convert,
  discountPercent,
  formatPrice,
  formatPriceShort,
  getCurrency,
  setCurrency,
  toNumber,
  useCurrency,
} from "./money";
