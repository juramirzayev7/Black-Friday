import { supabase } from "./supabase";

/**
 * The Auth dashboard has Google/Facebook/GitHub switched off by default, and
 * clicking a disabled provider only produces a raw Supabase error. This reads
 * the public settings once so the UI can hide what is not available.
 */
const PROVIDER_LABELS = {
  google: "Google",
  facebook: "Facebook",
  github: "GitHub",
  discord: "Discord",
};

let cache = null;

export async function fetchAuthProviders() {
  if (cache) return cache;
  if (!supabase) return [];

  try {
    const url = import.meta.env.VITE_SUPABASE_URL;
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
    if (!url || !key) return [];

    const res = await fetch(`${url}/auth/v1/settings`, {
      headers: { apikey: key },
    });
    if (!res.ok) return [];

    const settings = await res.json();
    cache = Object.entries(settings.external ?? {})
      .filter(([, enabled]) => enabled)
      .map(([name]) => name)
      .filter((name) => Object.hasOwn(PROVIDER_LABELS, name));
  } catch {
    cache = [];
  }
  return cache;
}

export function providerLabel(name) {
  return PROVIDER_LABELS[name] ?? name;
}

/** email/password sign-in is on unless the project says otherwise */
export function isEmailAuthEnabled(settings) {
  return !settings || settings.mailer_autoconfirm === false || settings.disable_signup !== true;
}
