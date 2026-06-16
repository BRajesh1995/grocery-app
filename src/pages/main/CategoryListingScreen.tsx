import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ChevronLeft, SlidersHorizontal, X } from "lucide-react";
import { useProductStore } from "../../stores/useProductStore";
import { CATEGORIES } from "../../data/mockData";
import { ProductCard } from "../../components/ProductCard";
import { SkeletonLoader } from "../../components/SkeletonLoader";
import { Category } from "../../types";

const BRANDS = ["Coca Cola", "Sprite", "Diet Coke", "Fresh", "Organic", "Pasteurised"];

export const CategoryListingScreen: React.FC = () => {
  const navigate = useNavigate();
  const { categoryPath } = useParams<{ categoryPath: string }>();
  const {
    filteredProducts,
    selectedCategory,
    setSelectedCategory,
    filters,
    toggleFilterCategory,
    toggleFilterBrand,
    clearFilters,
    applyFilters,
    isLoading
  } = useProductStore();

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync category state based on URL path params
  useEffect(() => {
    if (categoryPath) {
      const matchedCategory = CATEGORIES.find(
        (c) => c.id.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-") === categoryPath
      );
      if (matchedCategory) {
        setSelectedCategory(matchedCategory.id);
      }
    }
  }, [categoryPath, setSelectedCategory]);

  const handleApplyMobileFilters = () => {
    applyFilters();
    setMobileFilterOpen(false);
  };

  const handleClearAllFilters = () => {
    clearFilters();
    setMobileFilterOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* 1. Mobile Title Bar */}
      <div className="md:hidden flex justify-between items-center px-2 py-1">
        <button
          onClick={() => navigate("/explore")}
          className="p-1 rounded-full text-brandDark hover:bg-gray-100"
        >
          <ChevronLeft size={26} />
        </button>
        <h2 className="text-lg font-bold text-brandDark">
          {selectedCategory || "Products"}
        </h2>
        <button
          onClick={() => setMobileFilterOpen(true)}
          className="p-2 text-brandDark hover:text-primary transition-colors"
          title="Filters"
        >
          <SlidersHorizontal size={20} />
        </button>
      </div>

      {/* 2. Responsive Main Layout */}
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* DESKTOP FILTER SIDEBAR */}
        <aside className="hidden md:block w-64 flex-shrink-0 space-y-8 sticky top-24 self-start bg-white border border-borderGray p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-center pb-2 border-b border-borderGray">
            <h3 className="font-bold text-lg text-brandDark">Filters</h3>
            <button
              onClick={clearFilters}
              className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors"
            >
              Clear All
            </button>
          </div>

          {/* Categories Filter Group */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-brandDark tracking-wider uppercase">Categories</h4>
            <div className="space-y-2">
              {Object.values(Category).map((cat) => {
                const checked = filters.categories.includes(cat);
                return (
                  <label key={cat} className="flex items-center space-x-3 text-sm font-medium text-brandDark hover:text-primary cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => {
                        toggleFilterCategory(cat);
                        applyFilters();
                      }}
                      className="rounded border-gray-300 text-primary focus:ring-primary accent-primary h-4.5 w-4.5"
                    />
                    <span className={checked ? "text-primary font-semibold" : ""}>{cat}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Brands Filter Group */}
          <div className="space-y-3">
            <h4 className="font-bold text-sm text-brandDark tracking-wider uppercase">Brands</h4>
            <div className="space-y-2">
              {BRANDS.map((brand) => {
                const checked = filters.brands.includes(brand);
                return (
                  <label key={brand} className="flex items-center space-x-3 text-sm font-medium text-brandDark hover:text-primary cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => {
                        toggleFilterBrand(brand);
                        applyFilters();
                      }}
                      className="rounded border-gray-300 text-primary focus:ring-primary accent-primary h-4.5 w-4.5"
                    />
                    <span className={checked ? "text-primary font-semibold" : ""}>{brand}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </aside>

        {/* PRODUCTS GRID COLUMN */}
        <div className="flex-1 space-y-4">
          <div className="hidden md:flex justify-between items-center">
            <h2 className="text-2xl font-bold text-brandDark">
              {selectedCategory || "All Products"}
            </h2>
            <span className="text-sm font-semibold text-brandGray">
              {filteredProducts.length} items found
            </span>
          </div>

          {/* Grid list */}
          {isLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <SkeletonLoader count={8} />
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white border border-borderGray rounded-2xl p-16 text-center space-y-3 shadow-sm">
              <div className="text-4xl">📦</div>
              <h3 className="text-lg font-bold text-brandDark">No Products in this View</h3>
              <p className="text-sm text-brandGray max-w-xs mx-auto">
                No items match your filter settings. Clear filters or choose a different category.
              </p>
              <button
                onClick={clearFilters}
                className="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-all duration-200"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE FILTERS BOTTOM SHEET MODAL */}
      {mobileFilterOpen && (
        <div className="md:hidden fixed inset-0 bg-brandDark/50 z-50 flex flex-col justify-end">
          <div className="bg-white rounded-t-[30px] p-6 max-h-[85vh] overflow-y-auto flex flex-col space-y-6 shadow-2xl relative">
            <div className="flex justify-between items-center pb-2 border-b border-borderGray">
              <h3 className="font-extrabold text-xl text-brandDark">Filters</h3>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="p-1 text-brandGray hover:text-brandDark"
              >
                <X size={24} />
              </button>
            </div>

            {/* Mobile Categories Group */}
            <div className="space-y-3">
              <h4 className="font-bold text-sm text-brandGray uppercase tracking-wider">Categories</h4>
              <div className="grid grid-cols-2 gap-2">
                {Object.values(Category).map((cat) => {
                  const checked = filters.categories.includes(cat);
                  return (
                    <button
                      key={cat}
                      onClick={() => toggleFilterCategory(cat)}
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

            {/* Mobile Brands Group */}
            <div className="space-y-3">
              <h4 className="font-bold text-sm text-brandGray uppercase tracking-wider">Brands</h4>
              <div className="grid grid-cols-2 gap-2">
                {BRANDS.map((brand) => {
                  const checked = filters.brands.includes(brand);
                  return (
                    <button
                      key={brand}
                      onClick={() => toggleFilterBrand(brand)}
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

            {/* Actions CTA */}
            <div className="flex space-x-4 pt-4">
              <button
                onClick={handleClearAllFilters}
                className="flex-1 border border-borderGray text-brandDark font-semibold py-4 rounded-2xl active:scale-95 transition-all text-sm"
              >
                Reset
              </button>
              <button
                onClick={handleApplyMobileFilters}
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
