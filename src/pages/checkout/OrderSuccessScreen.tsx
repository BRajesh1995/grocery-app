import React from "react";
import { useNavigate } from "react-router-dom";
import { useToastStore } from "../../stores/useToastStore";

export const OrderSuccessScreen: React.FC = () => {
  const navigate = useNavigate();
  const showToast = useToastStore((state) => state.showToast);

  const handleTrackOrder = () => {
    showToast("Your order is being prepared. ETA: 35 minutes! 🚴", "info");
  };

  return (
    <div className="flex-1 bg-white flex flex-col items-center justify-center p-6 min-h-screen text-center space-y-8">
      {/* Success graphics */}
      <div className="space-y-6">
        <div className="h-44 w-44 rounded-full bg-primary-light/30 flex items-center justify-center text-primary shadow-inner mx-auto animate-bounce">
          <svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <div className="space-y-2 max-w-sm">
          <h2 className="text-2xl font-bold text-brandDark">
            Your Order has been accepted
          </h2>
          <p className="text-sm text-brandGray">
            Your items have been placed and are on their way to being processed
          </p>
        </div>
      </div>

      {/* Action CTA Buttons */}
      <div className="w-full max-w-sm space-y-4 pt-12">
        <button
          onClick={handleTrackOrder}
          className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 rounded-2xl transition-all duration-300 transform active:scale-95 shadow-md"
        >
          Track Order
        </button>
        <button
          onClick={() => navigate("/home")}
          className="w-full border border-borderGray text-brandDark hover:border-brandDark font-semibold py-4 rounded-2xl transition-all duration-300 transform active:scale-95"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};
