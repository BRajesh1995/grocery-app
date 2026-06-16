import React, { useState, useEffect } from "react";
import organicFruitImg from "../../assets/organic_fruit.jpg";
import { useNavigate } from "react-router-dom";
import { MapPin, Search } from "lucide-react";
import { useAuthStore } from "../../stores/useAuthStore";
import { useProductStore } from "../../stores/useProductStore";
import { ProductCard } from "../../components/ProductCard";
import { Category } from "../../types";

const BANNERS = [
  {
    title: "Fresh Vegetables",
    subtitle: "Get Up to 40% OFF",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80",
    bgColor: "bg-[#F7A593]/10"
  },
  {
    title: "Organic Fruits",
    subtitle: "100% Organic Sourced",
    image: organicFruitImg,
    bgColor: "bg-primary-light"
  }
];

export const HomeScreen: React.FC = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const products = useProductStore((state) => state.products);
  const { searchQuery, setSearchQuery, setSelectedCategory } = useProductStore();
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [activeBannerIdx, setActiveBannerIdx] = useState(0);

  // Rotate banners
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBannerIdx((prev) => (prev + 1) % BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    navigate("/explore");
  };

  // Group products for sections
  const exclusiveOffers = products.filter(
    (p) => p.category === Category.FRUITS_VEGETABLES
  );
  const bestSellers = products.filter(
    (p) => p.category === Category.DAIRY_EGGS || p.category === Category.BEVERAGES
  ).slice(0, 5);
  const groceriesList = products.filter(
    (p) => p.category === Category.OIL_GHEE || p.category === Category.BAKERY_SNACKS
  );

  const activeBanner = BANNERS[activeBannerIdx];

  return (
    <div className="space-y-6">
      {/* Mobile Top Header (hidden on Desktop layout since DesktopHeader covers it) */}
      <div className="md:hidden flex flex-col items-center px-4 pt-4 space-y-4">
        {/* Carrot logo */}
        <svg width="26" height="30" viewBox="0 0 30 33" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 0C13.2 2.1 11.2 3.6 8.7 4.1C6.2 4.6 3.2 3.8 0 2.2C0.6 5.3 1.9 8.1 3.9 10.4C5.9 12.7 8.5 14.1 11.5 14.7V17.3C8 17.6 4.9 19 2.5 21.3C0.1 23.6 -0.5 26.6 0.3 30.1C1.1 31.9 2.6 33 4.5 33H25.5C27.4 33 28.9 31.9 29.7 30.1C30.5 26.6 29.9 23.6 27.5 21.3C25.1 19 22 17.6 18.5 17.3V14.7C21.5 14.1 24.1 12.7 26.1 10.4C28.1 8.1 29.4 5.3 30 2.2C26.8 3.8 23.8 4.6 21.3 4.1C18.8 3.6 16.8 2.1 15 0Z" fill="#53B175" />
        </svg>
        {/* Location selector display */}
        <div
          onClick={() => navigate("/select-location")}
          className="flex items-center space-x-1 cursor-pointer hover:text-primary transition-colors text-brandDark"
        >
          <MapPin size={18} className="text-primary-dark" />
          <span className="text-sm font-semibold">
            {user?.area ? `${user.area}, ${user.zone}` : "Select Location"}
          </span>
        </div>

        {/* Mobile Search input */}
        <form onSubmit={handleSearchSubmit} className="w-full relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-brandGray" />
          </div>
          <input
            type="text"
            placeholder="Search Store..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full bg-brandLightGray pl-10 pr-4 py-3 rounded-2xl text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white transition-all duration-200"
          />
        </form>
      </div>

      {/* Banner Advertisement Panel */}
      <div
        className={`w-full rounded-3xl p-6 md:p-12 relative overflow-hidden transition-all duration-500 h-[150px] md:h-[220px] flex items-center ${activeBanner.bgColor} shadow-sm border border-gray-100/30`}
      >
        <div className="space-y-1 md:space-y-3 z-10 max-w-[50%]">
          <span className="text-[12px] md:text-sm font-semibold text-primary-dark bg-primary/10 px-3 py-1 rounded-full w-max block">
            Limited Offer
          </span>
          <h2 className="text-xl md:text-3xl font-extrabold text-brandDark leading-tight">
            {activeBanner.title}
          </h2>
          <p className="text-xs md:text-base font-semibold text-brandGray">
            {activeBanner.subtitle}
          </p>
        </div>
        <img
          src={activeBanner.image}
          alt={activeBanner.title}
          className="absolute right-0 top-0 bottom-0 h-full w-[45%] md:w-[40%] object-cover object-center rounded-l-[50px] md:rounded-l-[80px]"
        />
        {/* Banner dots indicator */}
        <div className="absolute bottom-3 left-6 flex space-x-1.5">
          {BANNERS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveBannerIdx(i)}
              className={`h-2 rounded-full transition-all duration-300 ${i === activeBannerIdx ? "w-5 bg-primary" : "w-2 bg-gray-300"
                }`}
            />
          ))}
        </div>
      </div>

      {/* 1. Exclusive Offer Horizontal List */}
      <div className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-lg md:text-2xl font-bold text-brandDark">
            Exclusive Offer
          </h2>
          <button
            onClick={() => {
              setSelectedCategory(Category.FRUITS_VEGETABLES);
              navigate("/category/fruits-vegetables");
            }}
            className="text-primary hover:text-primary-dark text-xs md:text-sm font-semibold transition-colors"
          >
            See all
          </button>
        </div>
        <div className="flex space-x-4 overflow-x-auto pb-4 no-scrollbar -mx-2 px-2">
          {exclusiveOffers.map((product) => (
            <div key={product.id} className="min-w-[150px] md:min-w-[200px] flex-shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {/* 2. Best Selling Horizontal List */}
      <div className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-lg md:text-2xl font-bold text-brandDark">
            Best Selling
          </h2>
          <button
            onClick={() => {
              setSelectedCategory(null);
              navigate("/explore");
            }}
            className="text-primary hover:text-primary-dark text-xs md:text-sm font-semibold transition-colors"
          >
            See all
          </button>
        </div>
        <div className="flex space-x-4 overflow-x-auto pb-4 no-scrollbar -mx-2 px-2">
          {bestSellers.map((product) => (
            <div key={product.id} className="min-w-[150px] md:min-w-[200px] flex-shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>

      {/* 3. Groceries Horizontal List */}
      <div className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-lg md:text-2xl font-bold text-brandDark">
            Groceries
          </h2>
          <button
            onClick={() => {
              setSelectedCategory(null);
              navigate("/explore");
            }}
            className="text-primary hover:text-primary-dark text-xs md:text-sm font-semibold transition-colors"
          >
            See all
          </button>
        </div>
        <div className="flex space-x-4 overflow-x-auto pb-4 no-scrollbar -mx-2 px-2">
          {groceriesList.map((product) => (
            <div key={product.id} className="min-w-[150px] md:min-w-[200px] flex-shrink-0">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
