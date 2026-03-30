import { useEffect, useState } from "react";
import { useStore } from "zustand";
import { auth } from "@/lib/auth";

export function useAuthStore() {
  return useStore(auth.store);
}

export function useIsAuthenticated() {
  return useStore(auth.store, (state) => state.isAuthenticated);
}

export function useSession() {
  return useStore(auth.store, (state) => state.session);
}

export function useIsHydrated() {
  const [hydrated, setHydrated] = useState(() => auth.store.persist.hasHydrated());

  useEffect(() => {
    if (hydrated) return;
    return auth.store.persist.onFinishHydration(() => setHydrated(true));
  }, [hydrated]);

  return hydrated;
}

export function signOut() {
  auth.store.getState().clearSession();
}
