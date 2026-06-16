import React from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingCart, Trash2, Heart } from "lucide-react";
import { useFavoriteStore } from "../../stores/useFavoriteStore";
import { useCartStore } from "../../stores/useCartStore";
import { useToastStore } from "../../stores/useToastStore";

export const FavoritesScreen: React.FC = () => {
  const navigate = useNavigate();
  const { favorites, toggleFavorite } = useFavoriteStore();
  const addItem = useCartStore((state) => state.addItem);
  const showToast = useToastStore((state) => state.showToast);

  const handleAddAllToCart = () => {
    if (favorites.length === 0) return;
    favorites.forEach((product) => {
      addItem(product, 1);
    });
    showToast(`Added ${favorites.length} items to your basket! 🛒`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center md:text-left border-b border-borderGray pb-4 flex justify-between items-center">
        <h2 className="text-xl md:text-3xl font-bold text-brandDark">
          Favorites
        </h2>
        {favorites.length > 0 && (
          <span className="text-sm font-semibold text-brandGray">
            {favorites.length} items
          </span>
        )}
      </div>

      {favorites.length > 0 ? (
        <div className="space-y-4 max-w-3xl md:mx-0">
          {/* List layout of Favorites */}
          <div className="divide-y divide-borderGray bg-white border border-borderGray rounded-2xl p-2 md:p-6 shadow-sm">
            {favorites.map((product) => (
              <div
                key={product.id}
                onClick={() => navigate(`/product/${product.id}`)}
                className="flex items-center justify-between py-4 px-2 hover:bg-gray-50/50 rounded-xl transition-colors cursor-pointer group"
              >
                {/* Product Image */}
                <div className="h-16 w-16 md:h-20 md:w-20 bg-gray-50 rounded-xl p-2 flex items-center justify-center overflow-hidden border border-gray-100 flex-shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full object-contain"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 24 24' fill='none' stroke='%23E2E2E2' stroke-width='1.5'%3E%3Crect x='3' y='3' width='18' height='18' rx='2'/%3E%3Ccircle cx='8.5' cy='8.5' r='1.5'/%3E%3Cpath d='m21 15-5-5L5 21'/%3E%3C/svg%3E"; }}
                  />
                </div>

                {/* Title & Unit details */}
                <div className="flex-1 min-w-0 mx-4">
                  <h3 className="font-bold text-sm md:text-base text-brandDark truncate leading-snug group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs md:text-sm text-brandGray font-medium mt-0.5">
                    {product.unit}
                  </p>
                </div>

                {/* Price and Add button */}
                <div className="flex items-center space-x-4">
                  <span className="font-bold text-sm md:text-base text-brandDark">
                    ${product.price.toFixed(2)}
                  </span>
                  
                  {/* Add to cart */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      addItem(product, 1);
                      showToast(`${product.name} added to basket! 🛒`);
                    }}
                    className="h-9 w-9 md:h-10 md:w-10 bg-primary hover:bg-primary-dark text-white rounded-xl flex items-center justify-center shadow-sm active:scale-95 transition-all duration-200"
                    aria-label={`Add ${product.name} to basket`}
                  >
                    <ShoppingCart size={16} />
                  </button>

                  {/* Remove from favorites */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(product);
                      showToast(`${product.name} removed from favorites`, "info");
                    }}
                    className="p-2 text-brandGray hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                    aria-label={`Remove ${product.name} from favorites`}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Add All To Cart Action Button */}
          <div className="pt-2">
            <button
              onClick={handleAddAllToCart}
              className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 transform active:scale-95 shadow-md flex items-center justify-center space-x-2"
            >
              <span>Add All To Basket</span>
            </button>
          </div>
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white border border-borderGray rounded-2xl p-16 text-center space-y-4 shadow-sm max-w-3xl">
          <div className="h-24 w-24 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto shadow-inner animate-pulse-slow">
            <Heart size={44} className="fill-red-100" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-brandDark">No Favorites Yet</h3>
            <p className="text-sm text-brandGray max-w-xs mx-auto">
              Explore products in our store and tap the heart icon on your favorite items to save them here.
            </p>
          </div>
          <button
            onClick={() => navigate("/explore")}
            className="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-all duration-200"
          >
            Explore Products
          </button>
        </div>
      )}
    </div>
  );
};
