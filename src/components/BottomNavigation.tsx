import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Store, Search, ShoppingCart, Heart, User } from "lucide-react";
import { useCartStore } from "../stores/useCartStore";
import { useFavoriteStore } from "../stores/useFavoriteStore";

export const BottomNavigation: React.FC = () => {
  const location = useLocation();
  const cartItemsCount = useCartStore((state) => state.getTotalItems());
  const favoriteItemsCount = useFavoriteStore((state) => state.favorites.length);

  const navItems = [
    { label: "Shop", path: "/home", icon: Store },
    { label: "Explore", path: "/explore", icon: Search },
    { label: "Cart", path: "/cart", icon: ShoppingCart, badge: cartItemsCount },
    { label: "Favorite", path: "/favorites", icon: Heart, badge: favoriteItemsCount },
    { label: "Account", path: "/profile", icon: User }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-borderGray py-2 px-6 flex justify-between items-center z-50 rounded-t-2xl shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path ||
          (item.path === "/explore" && location.pathname.startsWith("/category"));
        return (
          <Link
            key={item.label}
            to={item.path}
            className="flex flex-col items-center relative py-1 px-3 group"
          >
            <div className="relative">
              <Icon
                size={22}
                className={`transition-colors duration-200 ${isActive
                    ? "text-primary"
                    : "text-brandDark hover:text-primary-dark"
                  }`}
              />
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute -top-1.5 -right-2.5 bg-primary text-white text-[10px] font-semibold rounded-full h-4 w-4 flex items-center justify-center border border-white">
                  {item.badge}
                </span>
              )}
            </div>
            <span
              className={`text-[11px] mt-1 font-medium transition-colors duration-200 ${isActive ? "text-primary font-semibold" : "text-brandDark group-hover:text-primary-dark"
                }`}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};
