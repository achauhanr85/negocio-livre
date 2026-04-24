import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User } from "../types";

interface AppState {
  currentUser: User | null;
  currentDistributorId: string | null;
  sidebarOpen: boolean;
  setCurrentUser: (user: User) => void;
  setCurrentDistributor: (id: string) => void;
  setSidebarOpen: (open: boolean) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentUser: null,
      currentDistributorId: null,
      sidebarOpen: true,

      setCurrentUser: (user: User) =>
        set({
          currentUser: user,
          currentDistributorId: user.distributorId || null,
        }),

      setCurrentDistributor: (id: string) => set({ currentDistributorId: id }),

      setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),

      logout: () => set({ currentUser: null, currentDistributorId: null }),
    }),
    {
      name: "negocio-livre-app",
      partialize: (state) => ({
        currentUser: state.currentUser,
        currentDistributorId: state.currentDistributorId,
      }),
    },
  ),
);
