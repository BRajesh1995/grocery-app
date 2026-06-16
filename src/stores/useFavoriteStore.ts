import { create } from "zustand";
import { Product } from "../types";

interface FavoriteState {
  favorites: Product[];
  toggleFavorite: (product: Product) => void;
  isFavorite: (productId: string) => boolean;
}

export const useFavoriteStore = create<FavoriteState>((set, get) => {
  // Load initial favorites from localStorage
  const savedFavorites = localStorage.getItem("nectar_favorites");
  const initialFavorites = savedFavorites ? JSON.parse(savedFavorites) : [];

  const saveToStorage = (favorites: Product[]) => {
    localStorage.setItem("nectar_favorites", JSON.stringify(favorites));
  };

  return {
    favorites: initialFavorites,

    toggleFavorite: (product: Product) => {
      set((state) => {
        const isFav = state.favorites.some((fav) => fav.id === product.id);
        let newFavorites;
        if (isFav) {
          newFavorites = state.favorites.filter((fav) => fav.id !== product.id);
        } else {
          newFavorites = [...state.favorites, product];
        }
        saveToStorage(newFavorites);
        return { favorites: newFavorites };
      });
    },

    isFavorite: (productId: string) => {
      return get().favorites.some((fav) => fav.id === productId);
    }
  };
});
