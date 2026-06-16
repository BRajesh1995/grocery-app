import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X, AlertCircle } from "lucide-react";
import { useCartStore } from "../../stores/useCartStore";
import { useToastStore } from "../../stores/useToastStore";

export const CartScreen: React.FC = () => {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, getTotalPrice, clearCart } = useCartStore();
  const showToast = useToastStore((state) => state.showToast);
  
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0); // percentage
  const [promoError, setPromoError] = useState("");

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError("");
    if (promoCode.trim().toUpperCase() === "NECTAR10") {
      setAppliedDiscount(10);
      showToast("10% discount applied! 🎉");
    } else {
      setPromoError("Invalid promo code. Try 'NECTAR10'.");
      showToast("Invalid promo code.", "error");
    }
  };

  const subtotal = getTotalPrice();
  const discountAmount = subtotal * (appliedDiscount / 100);
  const deliveryCharge = subtotal > 0 ? 5.00 : 0.00;
  const tax = subtotal > 0 ? subtotal * 0.05 : 0.00; // 5% VAT
  const total = subtotal - discountAmount + deliveryCharge + tax;

  const handlePlaceOrder = () => {
    // Simulate placing order
    setCheckoutModalOpen(false);
    
    // Simulate API delay, then route randomly to Success (75%) or Failure (25%)
    setTimeout(() => {
      const isSuccess = Math.random() > 0.25;
      if (isSuccess) {
        clearCart();
        navigate("/checkout-success");
      } else {
        navigate("/checkout-failure");
      }
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center md:text-left border-b border-borderGray pb-4">
        <h2 className="text-xl md:text-3xl font-bold text-brandDark">
          My Cart
        </h2>
      </div>

      {items.length > 0 ? (
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          
          {/* LEFT COLUMN: LIST OF ITEMS */}
          <div className="w-full lg:flex-1 divide-y divide-borderGray bg-white border border-borderGray rounded-2xl p-4 md:p-6 shadow-sm">
            {items.map(({ product, quantity }) => (
              <div
                key={product.id}
                className="flex items-center justify-between py-6 first:pt-2 last:pb-2 gap-4"
              >
                {/* Product Image */}
                <div className="h-20 w-20 bg-gray-50 rounded-xl p-2 flex items-center justify-center overflow-hidden border border-gray-100 flex-shrink-0">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full object-contain"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 24 24' fill='none' stroke='%23E2E2E2' stroke-width='1.5'%3E%3Crect x='3' y='3' width='18' height='18' rx='2'/%3E%3Ccircle cx='8.5' cy='8.5' r='1.5'/%3E%3Cpath d='m21 15-5-5L5 21'/%3E%3C/svg%3E"; }}
                  />
                </div>

                {/* Info & Quantity controls */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-sm md:text-base text-brandDark truncate pr-2">
                      {product.name}
                    </h3>
                    <button
                      onClick={() => removeItem(product.id)}
                      className="text-brandGray hover:text-red-500 p-0.5 rounded-lg hover:bg-gray-50"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  
                  <p className="text-xs text-brandGray font-medium mt-0.5">
                    {product.unit}
                  </p>

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity Selector */}
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="px-2 py-1 border border-borderGray rounded-lg text-brandGray hover:text-brandDark transition-colors"
                        aria-label={`Decrease quantity of ${product.name}`}
                      >
                        -
                      </button>
                      <span className="text-sm font-bold text-brandDark w-4 text-center" aria-live="polite" aria-atomic="true">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="px-2 py-1 border border-borderGray rounded-lg text-primary hover:text-primary-dark transition-colors"
                        aria-label={`Increase quantity of ${product.name}`}
                      >
                        +
                      </button>
                    </div>

                    {/* Cost */}
                    <span className="font-bold text-sm md:text-base text-brandDark">
                      ${(product.price * quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT COLUMN: STICKY ORDER SUMMARY PANEL (DESKTOP) */}
          <aside className="w-full lg:w-96 lg:sticky lg:top-24 bg-white border border-borderGray p-6 rounded-2xl shadow-sm space-y-6">
            <h3 className="font-bold text-lg text-brandDark pb-2 border-b border-borderGray">
              Order Summary
            </h3>

            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="space-y-2">
              <label className="text-xs font-semibold text-brandGray uppercase tracking-wider block">
                Promo Code
              </label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  placeholder="Enter NECTAR10"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  className="flex-1 bg-brandLightGray px-3 py-2 rounded-xl text-xs border border-transparent focus:border-primary focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-dark text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoError && <p className="text-[10px] text-red-500 font-semibold">{promoError}</p>}
              {appliedDiscount > 0 && <p className="text-[10px] text-primary font-semibold">10% discount applied!</p>}
            </form>

            {/* Detailed math cost values */}
            <div className="space-y-3 text-sm font-medium text-brandGray">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-brandDark">${subtotal.toFixed(2)}</span>
              </div>
              {appliedDiscount > 0 && (
                <div className="flex justify-between text-primary">
                  <span>Discount (10%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery Charge</span>
                <span className="text-brandDark">${deliveryCharge.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (5% VAT)</span>
                <span className="text-brandDark">${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-borderGray pt-3 flex justify-between font-bold text-base text-brandDark">
                <span>Total Cost</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => setCheckoutModalOpen(true)}
              className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 transform active:scale-95 shadow-md flex justify-between items-center"
            >
              <span>Go to Checkout</span>
              <span className="bg-primary-dark px-3 py-1 rounded-lg text-xs font-bold">
                ${total.toFixed(2)}
              </span>
            </button>
          </aside>
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white border border-borderGray rounded-2xl p-16 text-center space-y-4 shadow-sm max-w-3xl">
          <div className="h-24 w-24 rounded-full bg-primary-light/40 text-primary flex items-center justify-center mx-auto shadow-inner animate-pulse-slow">
            <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-brandDark">Your Cart is Empty</h3>
            <p className="text-sm text-brandGray max-w-xs mx-auto">
              You haven't added any products to your cart yet. Explore our fresh catalog and start shopping!
            </p>
          </div>
          <button
            onClick={() => navigate("/explore")}
            className="bg-primary hover:bg-primary-dark text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition-all duration-200"
          >
            Explore Catalog
          </button>
        </div>
      )}

      {/* CHECKOUT POPUP OVERLAY MODAL */}
      {checkoutModalOpen && (
        <div className="fixed inset-0 bg-brandDark/50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fadeIn">
          <div className="bg-white rounded-t-[30px] sm:rounded-3xl p-6 w-full max-w-md shadow-2xl relative space-y-6 animate-slideUp">
            {/* Modal Header */}
            <div className="flex justify-between items-center pb-2 border-b border-borderGray">
              <h3 className="font-extrabold text-xl text-brandDark">Checkout</h3>
              <button
                onClick={() => setCheckoutModalOpen(false)}
                className="p-1 text-brandGray hover:text-brandDark"
              >
                <X size={24} />
              </button>
            </div>

            {/* Delivery option selectors */}
            <div className="space-y-4 text-sm font-semibold text-brandDark">
              {/* Delivery method */}
              <div className="flex justify-between items-center py-2 border-b border-borderGray">
                <span className="text-brandGray">Delivery</span>
                <span className="cursor-pointer hover:text-primary">Select Method &gt;</span>
              </div>

              {/* Payment choice */}
              <div className="flex justify-between items-center py-2 border-b border-borderGray">
                <span className="text-brandGray">Payment</span>
                <div className="flex items-center space-x-2 cursor-pointer hover:text-primary">
                  <span className="text-lg">💳</span>
                  <span>Visa **** 4242</span>
                </div>
              </div>

              {/* Promo code status */}
              <div className="flex justify-between items-center py-2 border-b border-borderGray">
                <span className="text-brandGray">Promo Code</span>
                <span className="text-primary cursor-pointer">
                  {appliedDiscount > 0 ? "10% Applied" : "Pick Discount &gt;"}
                </span>
              </div>

              {/* Total cost details */}
              <div className="flex justify-between items-center py-2 border-b border-borderGray">
                <span className="text-brandGray">Total Cost</span>
                <span className="font-bold">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Policy checkbox consent terms */}
            <div className="flex items-start space-x-3 text-xs text-brandGray leading-normal py-1">
              <AlertCircle size={16} className="text-brandGray flex-shrink-0 mt-0.5" />
              <span>
                By placing this order you agree to our{" "}
                <span className="text-primary hover:underline cursor-pointer font-bold">Terms & Conditions</span>.
              </span>
            </div>

            {/* Submit Action */}
            <button
              onClick={handlePlaceOrder}
              className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-2xl transition-colors active:scale-95 shadow-lg flex items-center justify-center space-x-2"
            >
              <span>Place Order</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
