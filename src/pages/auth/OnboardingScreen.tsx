import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../stores/useAuthStore";

export const OnboardingScreen: React.FC = () => {
  const navigate = useNavigate();
  const completeOnboarding = useAuthStore((state) => state.completeOnboarding);

  const handleGetStarted = () => {
    completeOnboarding();
    navigate("/signin-choice");
  };

  return (
    <div
      className="flex-1 flex flex-col justify-end min-h-screen md:min-h-[500px] md:justify-center relative bg-cover bg-center p-8 pb-16 md:py-12 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80')] md:bg-none bg-white"
    >
      {/* Gradient overlay via absolute element — avoids inline style */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/85 pointer-events-none md:hidden" />
      <div className="relative z-10 flex flex-col items-center text-center text-white md:text-brandDark max-w-sm mx-auto space-y-6">
        {/* Nectar logo (white carrot icon on mobile, primary green on desktop) */}
        <svg 
          width="48" 
          height="53" 
          viewBox="0 0 30 33" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="text-white md:text-primary"
        >
          <path d="M15 0C13.2 2.1 11.2 3.6 8.7 4.1C6.2 4.6 3.2 3.8 0 2.2C0.6 5.3 1.9 8.1 3.9 10.4C5.9 12.7 8.5 14.1 11.5 14.7V17.3C8 17.6 4.9 19 2.5 21.3C0.1 23.6 -0.5 26.6 0.3 30.1C1.1 31.9 2.6 33 4.5 33H25.5C27.4 33 28.9 31.9 29.7 30.1C30.5 26.6 29.9 23.6 27.5 21.3C25.1 19 22 17.6 18.5 17.3V14.7C21.5 14.1 24.1 12.7 26.1 10.4C28.1 8.1 29.4 5.3 30 2.2C26.8 3.8 23.8 4.6 21.3 4.1C18.8 3.6 16.8 2.1 15 0Z" fill="currentColor"/>
        </svg>

        <div className="space-y-3">
          <h2 className="text-4xl font-bold leading-tight font-sans tracking-wide">
            Welcome<br />to our store
          </h2>
          <p className="text-sm font-light text-gray-200 md:text-brandGray">
            Get your groceries in as fast as one hour
          </p>
        </div>

        <button
          onClick={handleGetStarted}
          className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-6 rounded-2xl transition-all duration-300 transform active:scale-95 shadow-lg"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};
