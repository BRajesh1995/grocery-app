import React from "react";
import { Link } from "react-router-dom";
import { Plus, Heart } from "lucide-react";
import { Product } from "../types";
import { useCartStore } from "../stores/useCartStore";
import { useFavoriteStore } from "../stores/useFavoriteStore";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem);
  const { toggleFavorite, isFavorite } = useFavoriteStore();
  const isFav = isFavorite(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product, 1);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className="bg-white border border-borderGray rounded-2xl p-4 flex flex-col justify-between hover:shadow-md hover:border-primary/40 transition-all duration-300 relative group cursor-pointer"
    >
      {/* Heart Toggle */}
      <button
        onClick={handleToggleFavorite}
        className="absolute top-3 right-3 p-1.5 rounded-full bg-white/80 hover:bg-white border border-gray-100 shadow-sm z-10 transition-colors"
        aria-label={isFav ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`}
      >
        <Heart
          size={16}
          className={`transition-colors duration-200 ${
            isFav ? "fill-red-500 text-red-500" : "text-brandGray hover:text-red-500"
          }`}
        />
      </button>

      {/* Product Image */}
      <div className="h-28 md:h-36 w-full flex items-center justify-center overflow-hidden mb-3 rounded-lg">
        <img
          src={product.image}
          alt={product.name}
          className="h-full object-contain group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          onError={(e) => { (e.currentTarget as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 24 24' fill='none' stroke='%23E2E2E2' stroke-width='1.5'%3E%3Crect x='3' y='3' width='18' height='18' rx='2'/%3E%3Ccircle cx='8.5' cy='8.5' r='1.5'/%3E%3Cpath d='m21 15-5-5L5 21'/%3E%3C/svg%3E"; }}
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-sm md:text-base font-bold text-brandDark line-clamp-1 leading-tight mb-0.5">
            {product.name}
          </h3>
          <p className="text-[12px] md:text-sm text-brandGray mb-3">
            {product.unit}
          </p>
        </div>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-base md:text-lg font-bold text-brandDark">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            className="h-9 w-9 md:h-10 md:w-10 bg-primary hover:bg-primary-dark text-white rounded-xl flex items-center justify-center shadow-sm hover:shadow transition-all duration-200 active:scale-95"
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus size={18} className="md:w-5 md:h-5" />
          </button>
        </div>
      </div>
    </Link>
  );
};
