// store/userStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface User {
  name: string | null;
  email: string | null;
  _id: string | null;
  token: string | null;
  isLoggedIn: boolean;
  year?: string;
}

interface UserStore {
  user: User | null;
  setUser: (user: User) => void;
  logout: () => void;
  updateYear: (year: string) => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),
      updateYear: (year) =>
        set((state) =>
          state.user ? { user: { ...state.user, year } } : state
        ),
    }),
    {
      name: "user-storage",
      storage: createJSONStorage(() => AsyncStorage), 
    }
  )
);
