import { useCallback, useEffect, useMemo, useState } from "react";

import { supabase } from "../lib/supabase";
import { AuthContext } from "./auth-context";

const PROFILE_COLUMNS = "id, full_name, email, phone, avatar_url, role, created_at";

/** Supabase only accepts these redirects, so the app cannot hard-code localhost */
function redirectTo(path) {
  const origin = window.location.origin;
  return `${origin}${path}`;
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  // true from the moment the recovery link lands until the password is changed
  const [recovering, setRecovering] = useState(false);

  // profile row, keyed by the account it belongs to
  const [profileState, setProfileState] = useState({ scope: undefined, profile: null });
  const userId = user?.id ?? null;
  if (profileState.scope !== userId) {
    setProfileState({ scope: userId, profile: null });
  }

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session ?? null);
      setUser(data.session?.user ?? null);
      setAuthLoading(false);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((event, next) => {
      // PASSWORD_RECOVERY fires when the emailed link is followed; the account
      // page then swaps the sign-in form for a "choose a new password" form
      if (event === "PASSWORD_RECOVERY") setRecovering(true);
      setSession(next);
      setUser(next?.user ?? null);
      setAuthLoading(false);
    });

    // a redirect that has not fired the event yet (fresh tab, PKCE-less link)
    if (window.location.hash.includes("type=recovery")) setRecovering(true);

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const loadProfile = useCallback(async (id) => {
    const { data } = await supabase
      .from("profiles")
      .select(PROFILE_COLUMNS)
      .eq("id", id)
      .maybeSingle();
    return data ?? null;
  }, []);

  useEffect(() => {
    if (!userId) return undefined;
    let cancelled = false;

    (async () => {
      const existing = await loadProfile(userId);
      if (cancelled) return;

      if (existing) {
        setProfileState({ scope: userId, profile: existing });
        return;
      }

      // the auth trigger may predate this user's row
      const fullName =
        user.user_metadata?.full_name ?? user.email?.split("@")[0] ?? "";
      const { data: created } = await supabase
        .from("profiles")
        .upsert({ id: userId, full_name: fullName, email: user.email ?? null })
        .select(PROFILE_COLUMNS)
        .single();
      if (!cancelled) setProfileState({ scope: userId, profile: created ?? null });
    })();

    return () => {
      cancelled = true;
    };
    // `user` is only read for the metadata fallback
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, loadProfile]);

  // an admin can change somebody's role, so the panel re-reads the profile
  // after every admin write instead of trusting the cached copy
  const reloadProfile = useCallback(async () => {
    if (!userId) return null;
    const fresh = await loadProfile(userId);
    setProfileState({ scope: userId, profile: fresh });
    return fresh;
  }, [userId, loadProfile]);

  const signUp = useCallback(async ({ name, email, password }) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
        emailRedirectTo: redirectTo("/account"),
      },
    });
    if (error) throw error;
    return data;
  }, []);

  const signIn = useCallback(async ({ email, password }) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  }, []);

  const signInWithProvider = useCallback(async (provider) => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: redirectTo("/account") },
    });
    if (error) throw error;
  }, []);

  const signOut = useCallback(async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }, []);

  const sendPasswordReset = useCallback(async (email) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: redirectTo("/account?recovery=1"),
    });
    if (error) throw error;
  }, []);

  const updatePassword = useCallback(async (password) => {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) throw error;
    setRecovering(false);
  }, []);

  const updateProfile = useCallback(
    async (patch) => {
      if (!userId) throw new Error("You need to sign in first");
      const allowed = {};
      if (typeof patch.full_name === "string") allowed.full_name = patch.full_name.trim();
      if (typeof patch.phone === "string") allowed.phone = patch.phone.trim() || null;
      if (typeof patch.avatar_url === "string") allowed.avatar_url = patch.avatar_url || null;

      const { data, error } = await supabase
        .from("profiles")
        .update(allowed)
        .eq("id", userId)
        .select(PROFILE_COLUMNS)
        .single();
      if (error) throw error;
      setProfileState({ scope: userId, profile: data });
      return data;
    },
    [userId],
  );

  const role = profileState.profile?.role ?? "user";

  const value = useMemo(
    () => ({
      session,
      user,
      profile: profileState.profile,
      role,
      isAdmin: role === "admin",
      loading: authLoading,
      isAuthenticated: Boolean(user),
      // "" only while signed out — Checkout seeds its form from this, so it
      // must never be the string "undefined"
      displayName:
        profileState.profile?.full_name ||
        user?.user_metadata?.full_name ||
        user?.email ||
        "",
      recovering,
      signUp,
      signIn,
      signInWithProvider,
      signOut,
      sendPasswordReset,
      updatePassword,
      updateProfile,
      reloadProfile,
    }),
    [
      session,
      user,
      profileState.profile,
      role,
      authLoading,
      recovering,
      signUp,
      signIn,
      signInWithProvider,
      signOut,
      sendPasswordReset,
      updatePassword,
      updateProfile,
      reloadProfile,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
