import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { useProductStore } from "../../stores/useProductStore";
import { CATEGORIES } from "../../data/mockData";
import { ProductCard } from "../../components/ProductCard";
import { SkeletonLoader } from "../../components/SkeletonLoader";
import { Category } from "../../types";

const BRANDS = ["Coca Cola", "Sprite", "Diet Coke", "Fresh", "Organic", "Pasteurised"];

export const ExploreScreen: React.FC = () => {
  const navigate = useNavigate();
  const {
    filteredProducts,
    searchQuery,
    setSearchQuery,
    setSelectedCategory,
    filters,
    toggleFilterCategory,
    toggleFilterBrand,
    clearFilters,
    applyFilters,
    isLoading
  } = useProductStore();

  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [showFiltersModal, setShowFiltersModal] = useState(false);

  // Sync local input with store search query
  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  // Debounce search input
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (localSearch !== searchQuery) {
        setSearchQuery(localSearch);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [localSearch]);

  const handleCategoryClick = (category: Category) => {
    setSelectedCategory(category);
    // Convert Category Enum name to URL-friendly path
    const urlPath = category.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-");
    navigate(`/category/${urlPath}`);
  };

  const handleApplyFilters = () => {
    applyFilters();
    setShowFiltersModal(false);
  };

  const handleClearFilters = () => {
    clearFilters();
    setShowFiltersModal(false);
  };

  const isSearching = searchQuery.trim() !== "";
  const hasActiveFilters = filters.categories.length > 0 || filters.brands.length > 0;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="text-center md:text-left">
        <h2 className="text-xl md:text-3xl font-bold text-brandDark">
          {isSearching ? `Search Results for "${searchQuery}"` : "Find Products"}
        </h2>
      </div>

      {/* Mobile-only search bar */}
      <div className="md:hidden flex items-center space-x-2">
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-brandGray" />
          </div>
          <input
            id="explore-search"
            type="text"
            placeholder="Search Store..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full bg-brandLightGray pl-10 pr-4 py-3 rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white transition-all duration-200"
            aria-label="Search products"
          />
        </div>

        {/* Filters toggle button */}
        <button
          onClick={() => setShowFiltersModal(true)}
          className={`relative p-3 rounded-2xl transition-colors ${
            hasActiveFilters
              ? "bg-primary text-white"
              : "bg-brandLightGray hover:bg-gray-200 text-brandDark"
          }`}
          aria-label="Open filters"
        >
          <SlidersHorizontal size={18} />
          {hasActiveFilters && (
            <span className="absolute -top-1 -right-1 bg-white text-primary text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center border border-primary">
              {filters.categories.length + filters.brands.length}
            </span>
          )}
        </button>
      </div>

      {isSearching ? (
        /* Render Search Results Grid */
        <div>
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <SkeletonLoader count={8} />
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 space-y-3">
              <div className="text-5xl">🔍</div>
              <h3 className="text-lg font-bold text-brandDark">No Products Found</h3>
              <p className="text-sm text-brandGray max-w-xs mx-auto">
                We couldn't find any products matching your search. Try adjusting your keywords.
              </p>
              <button
                onClick={() => setLocalSearch("")}
                className="text-primary hover:text-primary-dark font-semibold text-sm transition-colors"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Render Categories Grid */
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((category) => (
            <div
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && handleCategoryClick(category.id)}
              aria-label={`Browse ${category.name}`}
              className={`${category.bgColor} ${category.borderColor} border rounded-2xl p-4 flex flex-col items-center justify-between hover:shadow-md cursor-pointer transition-all duration-300 transform hover:-translate-y-0.5 aspect-square`}
            >
              <div className="h-20 w-20 flex items-center justify-center overflow-hidden mb-3">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full object-contain"
                  loading="lazy"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                />
              </div>
              <h3 className="text-center text-sm md:text-base font-bold text-brandDark leading-tight line-clamp-2">
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      )}

      {/* MOBILE FILTERS BOTTOM SHEET MODAL */}
      {showFiltersModal && (
        <div
          className="md:hidden fixed inset-0 bg-brandDark/50 z-50 flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Product filters"
        >
          <div className="bg-white rounded-t-[30px] p-6 max-h-[85vh] overflow-y-auto flex flex-col space-y-6 shadow-2xl">
            {/* Header */}
            <div className="flex justify-between items-center pb-2 border-b border-borderGray">
              <h3 className="font-extrabold text-xl text-brandDark">Filters</h3>
              <button
                onClick={() => setShowFiltersModal(false)}
                className="p-1 text-brandGray hover:text-brandDark"
                aria-label="Close filters"
              >
                <X size={24} />
              </button>
            </div>

            {/* Categories Group */}
            <div className="space-y-3">
              <h4 className="font-bold text-sm text-brandGray uppercase tracking-wider">Categories</h4>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(Category).map((cat) => {
                  const checked = filters.categories.includes(cat);
                  return (
                    <button
                      key={cat}
                      onClick={() => toggleFilterCategory(cat)}
                      aria-pressed={checked}
                      className={`text-xs text-left p-3 rounded-xl border font-semibold transition-all duration-200 ${
                        checked
                          ? "bg-primary-light border-primary text-primary"
                          : "border-borderGray hover:border-brandDark/25 text-brandDark"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Brands Group */}
            <div className="space-y-3">
              <h4 className="font-bold text-sm text-brandGray uppercase tracking-wider">Brands</h4>
              <div className="grid grid-cols-2 gap-2">
                {BRANDS.map((brand) => {
                  const checked = filters.brands.includes(brand);
                  return (
                    <button
                      key={brand}
                      onClick={() => toggleFilterBrand(brand)}
                      aria-pressed={checked}
                      className={`text-xs text-left p-3 rounded-xl border font-semibold transition-all duration-200 ${
                        checked
                          ? "bg-primary-light border-primary text-primary"
                          : "border-borderGray hover:border-brandDark/25 text-brandDark"
                      }`}
                    >
                      {brand}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-4 pt-4">
              <button
                onClick={handleClearFilters}
                className="flex-1 border border-borderGray text-brandDark font-semibold py-4 rounded-2xl active:scale-95 transition-all text-sm"
              >
                Reset
              </button>
              <button
                onClick={handleApplyFilters}
                className="flex-1 bg-primary text-white font-semibold py-4 rounded-2xl active:scale-95 transition-all text-sm"
              >
                Apply Filter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
