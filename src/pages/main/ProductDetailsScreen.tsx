import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, Heart, Minus, Plus, ChevronDown, ChevronUp, Star } from "lucide-react";
import { useProductStore } from "../../stores/useProductStore";
import { useCartStore } from "../../stores/useCartStore";
import { useFavoriteStore } from "../../stores/useFavoriteStore";
import { useToastStore } from "../../stores/useToastStore";

export const ProductDetailsScreen: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  
  const products = useProductStore((state) => state.products);
  const addItem = useCartStore((state) => state.addItem);
  const { toggleFavorite, isFavorite } = useFavoriteStore();
  const showToast = useToastStore((state) => state.showToast);

  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState<string | null>("detail");

  const product = products.find((p) => p.id === productId);
  const isFav = product ? isFavorite(product.id) : false;

  useEffect(() => {
    // Reset quantity when product ID changes
    setQuantity(1);
  }, [productId]);

  if (!product) {
    return (
      <div className="text-center py-20 space-y-4">
        <h3 className="text-xl font-bold text-brandDark">Product Not Found</h3>
        <button
          onClick={() => navigate("/home")}
          className="text-primary hover:underline font-semibold"
        >
          Go Back to Store
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product, quantity);
    showToast(`Added ${quantity}× ${product.name} to basket! 🛒`);
  };

  const toggleAccordion = (section: string) => {
    setActiveAccordion(activeAccordion === section ? null : section);
  };

  return (
    <div className="space-y-6">
      {/* 1. Mobile Top Nav bar */}
      <div className="md:hidden flex justify-between items-center px-2 py-1">
        <button
          onClick={() => navigate(-1)}
          className="p-1 rounded-full text-brandDark hover:bg-gray-100"
        >
          <ChevronLeft size={26} />
        </button>
        <span className="text-sm font-bold text-brandDark">Product Details</span>
        <button
          onClick={() => toggleFavorite(product)}
          className="p-2 text-brandDark hover:text-red-500 transition-colors"
          aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart size={20} className={isFav ? "fill-red-500 text-red-500" : ""} />
        </button>
      </div>

      {/* 2. Responsive Main Layout */}
      <div className="flex flex-col md:flex-row gap-8 lg:gap-16 items-start">
        
        {/* LEFT COLUMN: PRODUCT IMAGE */}
        <div className="w-full md:w-1/2 bg-[#F2F3F2] rounded-3xl p-8 flex items-center justify-center h-[300px] md:h-[450px] relative overflow-hidden border border-gray-100 shadow-sm">
          <img
            src={product.image}
            alt={product.name}
            className="h-full object-contain hover:scale-105 transition-transform duration-300"
            onError={(e) => { (e.currentTarget as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 24 24' fill='none' stroke='%23E2E2E2' stroke-width='1.5'%3E%3Crect x='3' y='3' width='18' height='18' rx='2'/%3E%3Ccircle cx='8.5' cy='8.5' r='1.5'/%3E%3Cpath d='m21 15-5-5L5 21'/%3E%3C/svg%3E"; }}
          />
        </div>

        {/* RIGHT COLUMN: INFO & ACCORDIONS */}
        <div className="w-full md:w-1/2 space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between items-start">
              <h1 className="text-2xl md:text-3xl font-extrabold text-brandDark tracking-tight">
                {product.name}
              </h1>
              {/* Desktop heart favorite */}
              <button
                onClick={() => toggleFavorite(product)}
                className="hidden md:flex p-2 rounded-full border border-borderGray hover:bg-red-50 hover:text-red-500 transition-colors shadow-sm"
                aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
              >
                <Heart size={22} className={isFav ? "fill-red-500 text-red-500" : "text-brandGray"} />
              </button>
            </div>
            <p className="text-sm md:text-base text-brandGray font-semibold">
              {product.unit}
            </p>
          </div>

          {/* Quantity selector and Price */}
          <div className="flex items-center justify-between py-4 border-y border-borderGray">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="p-2 border border-borderGray rounded-xl text-brandGray hover:text-brandDark hover:border-brandDark transition-colors active:scale-95"
              >
                <Minus size={18} />
              </button>
              <span className="text-lg font-bold text-brandDark w-6 text-center select-none">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="p-2 border border-borderGray rounded-xl text-primary hover:text-primary-dark hover:border-primary transition-colors active:scale-95"
              >
                <Plus size={18} />
              </button>
            </div>
            <span className="text-2xl md:text-3xl font-bold text-brandDark">
              ${(product.price * quantity).toFixed(2)}
            </span>
          </div>

          {/* Collapsible details accordions */}
          <div className="space-y-4">
            {/* Accordion 1: Product Detail */}
            <div className="border-b border-borderGray pb-3">
              <button
                onClick={() => toggleAccordion("detail")}
                className="w-full flex justify-between items-center py-2 text-left font-bold text-base text-brandDark hover:text-primary transition-colors"
              >
                <span>Product Detail</span>
                {activeAccordion === "detail" ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              {activeAccordion === "detail" && (
                <p className="text-sm text-brandGray leading-relaxed mt-2 animate-fadeIn">
                  {product.description}
                </p>
              )}
            </div>

            {/* Accordion 2: Nutrition */}
            <div className="border-b border-borderGray pb-3">
              <button
                onClick={() => toggleAccordion("nutrition")}
                className="w-full flex justify-between items-center py-2 text-left font-bold text-base text-brandDark hover:text-primary transition-colors"
              >
                <span>Nutritions</span>
                <div className="flex items-center space-x-2">
                  <span className="text-xs bg-brandLightGray px-2 py-0.5 rounded text-brandGray font-semibold">
                    {product.nutrition}
                  </span>
                  {activeAccordion === "nutrition" ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </button>
              {activeAccordion === "nutrition" && (
                <p className="text-sm text-brandGray leading-relaxed mt-2">
                  Contains natural sugars, carbonated water, extracts, and acid regulators depending on batch type. Sourced organically and packaged under strict quality controls.
                </p>
              )}
            </div>

            {/* Accordion 3: Reviews */}
            <div className="border-b border-borderGray pb-3">
              <button
                onClick={() => toggleAccordion("reviews")}
                className="w-full flex justify-between items-center py-2 text-left font-bold text-base text-brandDark hover:text-primary transition-colors"
              >
                <span>Review</span>
                <div className="flex items-center space-x-1 text-orange-400">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < Math.floor(product.rating) ? "fill-orange-400 text-orange-400" : "text-gray-300"}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-brandGray">
                    ({product.reviewsCount})
                  </span>
                  {activeAccordion === "reviews" ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </button>
              {activeAccordion === "reviews" && (
                <div className="mt-3 space-y-3">
                  <div className="text-xs border-l-2 border-primary pl-3 py-1 space-y-1">
                    <p className="font-bold text-brandDark">Ahad A. <span className="font-normal text-brandGray">- Verified Buyer</span></p>
                    <p className="text-brandGray">"Extremely fresh and well packaged. Fast delivery to Banasree. Highly recommended!"</p>
                  </div>
                  <div className="text-xs border-l-2 border-primary pl-3 py-1 space-y-1">
                    <p className="font-bold text-brandDark">Sara T. <span className="font-normal text-brandGray">- Verified Buyer</span></p>
                    <p className="text-brandGray">"Great price for this quality. Will buy again!"</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Basket Button */}
          <div className="pt-4">
            <button
              onClick={handleAddToCart}
              className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 transform active:scale-95 shadow-md flex items-center justify-center space-x-3"
            >
              <span>Add To Basket</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
