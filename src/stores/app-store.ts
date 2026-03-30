import { create } from "zustand";

interface AppStoreState {
  initialized: boolean;
  markInitialized: () => void;
  reset: () => void;
}

export const useAppStore = create<AppStoreState>((set) => ({
  initialized: false,
  markInitialized: () => set({ initialized: true }),
  reset: () => set({ initialized: false }),
}));
