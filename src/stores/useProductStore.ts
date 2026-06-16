import { create } from "zustand";
import { Category, Product } from "../types";
import { PRODUCTS } from "../data/mockData";

interface ProductFilters {
  categories: Category[];
  brands: string[];
}

interface ProductState {
  products: Product[];
  filteredProducts: Product[];
  searchQuery: string;
  selectedCategory: Category | null;
  filters: ProductFilters;
  isLoading: boolean;
  
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: Category | null) => void;
  toggleFilterCategory: (category: Category) => void;
  toggleFilterBrand: (brand: string) => void;
  clearFilters: () => void;
  applyFilters: () => Promise<void>;
}

export const useProductStore = create<ProductState>((set, get) => {
  return {
    products: PRODUCTS,
    filteredProducts: PRODUCTS,
    searchQuery: "",
    selectedCategory: null,
    filters: {
      categories: [],
      brands: []
    },
    isLoading: false,

    setSearchQuery: (query: string) => {
      set({ searchQuery: query });
      get().applyFilters();
    },

    setSelectedCategory: (category: Category | null) => {
      set({ selectedCategory: category });
      get().applyFilters();
    },

    toggleFilterCategory: (category: Category) => {
      set((state) => {
        const categories = state.filters.categories.includes(category)
          ? state.filters.categories.filter((c) => c !== category)
          : [...state.filters.categories, category];
        return { filters: { ...state.filters, categories } };
      });
    },

    toggleFilterBrand: (brand: string) => {
      set((state) => {
        const brands = state.filters.brands.includes(brand)
          ? state.filters.brands.filter((b) => b !== brand)
          : [...state.filters.brands, brand];
        return { filters: { ...state.filters, brands } };
      });
    },

    clearFilters: () => {
      set({
        filters: { categories: [], brands: [] }
      });
      get().applyFilters();
    },

    applyFilters: async () => {
      set({ isLoading: true });
      // Simulate API delay for search/filtering
      await new Promise((resolve) => setTimeout(resolve, 300));
      
      const { products, searchQuery, selectedCategory, filters } = get();

      let result = [...products];

      // 1. Search Query Filter
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase().trim();
        result = result.filter(
          (p) =>
            p.name.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );
      }

      // 2. Main Category Filter (from explore page selection)
      if (selectedCategory) {
        result = result.filter((p) => p.category === selectedCategory);
      }

      // 3. Multi-select Filters (from filter dialog modal)
      if (filters.categories.length > 0) {
        result = result.filter((p) => filters.categories.includes(p.category));
      }

      if (filters.brands.length > 0) {
        result = result.filter((p) => {
          // Simplistic brand match: check if product name contains the brand name
          return filters.brands.some((b) =>
            p.name.toLowerCase().includes(b.toLowerCase())
          );
        });
      }

      set({ filteredProducts: result, isLoading: false });
    }
  };
});
