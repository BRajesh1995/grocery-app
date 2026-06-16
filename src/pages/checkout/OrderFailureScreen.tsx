import React from "react";
import { useNavigate } from "react-router-dom";
import { XCircle } from "lucide-react";

export const OrderFailureScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 bg-white flex flex-col items-center justify-center p-6 min-h-screen text-center space-y-8">
      {/* Failure graphics */}
      <div className="space-y-6">
        <div className="h-44 w-44 rounded-full bg-red-50 flex items-center justify-center text-red-500 shadow-inner mx-auto animate-pulse-slow">
          <XCircle size={84} strokeWidth={1.5} />
        </div>

        <div className="space-y-2 max-w-sm">
          <h2 className="text-2xl font-bold text-brandDark">
            Oops! Order Failed
          </h2>
          <p className="text-sm text-brandGray">
            Something went wrong. Please check your credit balance or network connection and try again.
          </p>
        </div>
      </div>

      {/* Action CTA Buttons */}
      <div className="w-full max-w-sm space-y-4 pt-12">
        <button
          onClick={() => navigate("/cart")}
          className="w-full bg-[#181725] hover:bg-[#2b2a3a] text-white font-semibold py-4 rounded-2xl transition-all duration-300 transform active:scale-95 shadow-md"
        >
          Please Try Again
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
