import { create } from "zustand";
import { User } from "../types";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isOnboarded: boolean;
  hasSelectedLocation: boolean;
  tempPhoneNumber: string;
  login: (email: string, name?: string) => Promise<boolean>;
  signup: (name: string, email: string) => Promise<boolean>;
  logout: () => void;
  setPhoneNumber: (phone: string) => void;
  setLocation: (zone: string, area: string) => void;
  completeOnboarding: () => void;
}

export const useAuthStore = create<AuthState>((set) => {
  // Load initial state from localStorage
  const savedUser = localStorage.getItem("nectar_user");
  const savedOnboarded = localStorage.getItem("nectar_onboarded") === "true";
  const savedLocation = localStorage.getItem("nectar_location") === "true";

  return {
    user: savedUser ? JSON.parse(savedUser) : null,
    isAuthenticated: !!savedUser,
    isOnboarded: savedOnboarded,
    hasSelectedLocation: savedLocation,
    tempPhoneNumber: "",

    login: async (email: string, name = "Nectar Customer") => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      set((state) => {
        const newUser: User = {
          name,
          email,
          phoneNumber: state.tempPhoneNumber || "+1 234 567 890",
          zone: state.user?.zone || "",
          area: state.user?.area || ""
        };
        localStorage.setItem("nectar_user", JSON.stringify(newUser));
        return { user: newUser, isAuthenticated: true };
      });
      return true;
    },

    signup: async (name: string, email: string) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      set((state) => {
        const newUser: User = {
          name,
          email,
          phoneNumber: state.tempPhoneNumber || "+1 234 567 890",
          zone: "",
          area: ""
        };
        localStorage.setItem("nectar_user", JSON.stringify(newUser));
        return { user: newUser, isAuthenticated: true };
      });
      return true;
    },

    logout: () => {
      localStorage.removeItem("nectar_user");
      localStorage.removeItem("nectar_location");
      set({ user: null, isAuthenticated: false, hasSelectedLocation: false });
    },

    setPhoneNumber: (phone: string) => {
      set({ tempPhoneNumber: phone });
    },

    setLocation: (zone: string, area: string) => {
      set((state) => {
        if (!state.user) return state;
        const updatedUser = { ...state.user, zone, area };
        localStorage.setItem("nectar_user", JSON.stringify(updatedUser));
        localStorage.setItem("nectar_location", "true");
        return { user: updatedUser, hasSelectedLocation: true };
      });
    },

    completeOnboarding: () => {
      localStorage.setItem("nectar_onboarded", "true");
      set({ isOnboarded: true });
    }
  };
});
