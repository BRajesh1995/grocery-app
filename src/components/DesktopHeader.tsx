import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, Heart, User, LogOut, Search } from "lucide-react";
import { useCartStore } from "../stores/useCartStore";
import { useFavoriteStore } from "../stores/useFavoriteStore";
import { useProductStore } from "../stores/useProductStore";
import { useAuthStore } from "../stores/useAuthStore";

export const DesktopHeader: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const cartItemsCount = useCartStore((state) => state.getTotalItems());
  const favoriteItemsCount = useFavoriteStore((state) => state.favorites.length);
  const { searchQuery, setSearchQuery } = useProductStore();
  const { user, logout, isAuthenticated } = useAuthStore();
  const [localSearch, setLocalSearch] = useState(searchQuery);

  // Sync local search input with global search state
  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  // Debounced search trigger
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      if (localSearch !== searchQuery) {
        setSearchQuery(localSearch);
        if (localSearch.trim() && location.pathname !== "/explore") {
          navigate("/explore");
        }
      }
    }, 400);

    return () => clearTimeout(delayDebounceFn);
  }, [localSearch]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    if (location.pathname !== "/explore") {
      navigate("/explore");
    }
  };

  const navItems = [
    { label: "Shop", path: "/home" },
    { label: "Explore Categories", path: "/explore" }
  ];

  if (!isAuthenticated) return null;

  return (
    <header className="sticky top-0 bg-white border-b border-borderGray shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
        {/* Logo */}
        <Link to="/home" className="flex items-center space-x-2">
          {/* Logo SVG */}
          <svg width="30" height="33" viewBox="0 0 30 33" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 0C13.2 2.1 11.2 3.6 8.7 4.1C6.2 4.6 3.2 3.8 0 2.2C0.6 5.3 1.9 8.1 3.9 10.4C5.9 12.7 8.5 14.1 11.5 14.7V17.3C8 17.6 4.9 19 2.5 21.3C0.1 23.6 -0.5 26.6 0.3 30.1C1.1 31.9 2.6 33 4.5 33H25.5C27.4 33 28.9 31.9 29.7 30.1C30.5 26.6 29.9 23.6 27.5 21.3C25.1 19 22 17.6 18.5 17.3V14.7C21.5 14.1 24.1 12.7 26.1 10.4C28.1 8.1 29.4 5.3 30 2.2C26.8 3.8 23.8 4.6 21.3 4.1C18.8 3.6 16.8 2.1 15 0Z" fill="#53B175"/>
          </svg>
          <span className="text-2xl font-bold tracking-tight text-brandDark">
            nectar
          </span>
        </Link>

        {/* Search Input */}
        <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md mx-8 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-brandGray" />
          </div>
          <input
            type="text"
            placeholder="Search store, products..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full bg-brandLightGray pl-10 pr-4 py-2 rounded-xl text-sm border border-transparent focus:border-primary focus:bg-white focus:outline-none transition-all duration-200"
          />
        </form>

        {/* Navigation & Action Links */}
        <nav className="flex items-center space-x-8">
          <div className="flex space-x-6">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`text-sm font-semibold transition-colors duration-200 ${
                    isActive ? "text-primary border-b-2 border-primary pb-2" : "text-brandDark hover:text-primary"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="h-6 w-px bg-borderGray" />

          {/* Action icons */}
          <div className="flex items-center space-x-6">
            {/* Favorites */}
            <Link to="/favorites" className="relative group p-1.5 rounded-full hover:bg-gray-100 transition-colors" aria-label="Favorites">
              <Heart size={22} className="text-brandDark group-hover:text-primary transition-colors" />
              {favoriteItemsCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[10px] font-bold rounded-full h-4.5 w-4.5 flex items-center justify-center border-2 border-white">
                  {favoriteItemsCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative group p-1.5 rounded-full hover:bg-gray-100 transition-colors" aria-label="Shopping cart">
              <ShoppingCart size={22} className="text-brandDark group-hover:text-primary transition-colors" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[10px] font-bold rounded-full h-4.5 w-4.5 flex items-center justify-center border-2 border-white">
                  {cartItemsCount}
                </span>
              )}
            </Link>

            {/* Profile info / Account */}
            <Link to="/profile" className="flex items-center space-x-2 p-1.5 rounded-full hover:bg-gray-100 transition-colors">
              <div className="h-8 w-8 rounded-full bg-primary-light flex items-center justify-center text-primary font-bold text-sm">
                {user?.name ? user.name[0].toUpperCase() : "U"}
              </div>
              <span className="text-sm font-medium text-brandDark hidden lg:inline-block">
                {user?.name || "Profile"}
              </span>
            </Link>

            {/* Logout */}
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
              aria-label="Log out"
              className="p-1.5 rounded-full hover:bg-red-50 hover:text-red-600 text-brandGray transition-colors"
            >
              <LogOut size={22} />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};
