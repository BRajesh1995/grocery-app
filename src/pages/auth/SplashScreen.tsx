import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../stores/useAuthStore";

export const SplashScreen: React.FC = () => {
  const navigate = useNavigate();
  const { isOnboarded, isAuthenticated, hasSelectedLocation } = useAuthStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isAuthenticated) {
        if (hasSelectedLocation) {
          navigate("/home");
        } else {
          navigate("/select-location");
        }
      } else if (isOnboarded) {
        navigate("/signin-choice");
      } else {
        navigate("/onboarding");
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate, isAuthenticated, isOnboarded, hasSelectedLocation]);

  return (
    <div className="flex-1 bg-primary flex items-center justify-center min-h-screen relative overflow-hidden">
      {/* Visual background circles for details */}
      <div className="absolute w-[300px] h-[300px] bg-white/5 rounded-full -top-12 -left-12 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] bg-white/5 rounded-full -bottom-16 -right-16 pointer-events-none" />
      
      <div className="flex items-center space-x-4 animate-bounce">
        {/* Nectar logo in white */}
        <svg width="60" height="66" viewBox="0 0 30 33" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 0C13.2 2.1 11.2 3.6 8.7 4.1C6.2 4.6 3.2 3.8 0 2.2C0.6 5.3 1.9 8.1 3.9 10.4C5.9 12.7 8.5 14.1 11.5 14.7V17.3C8 17.6 4.9 19 2.5 21.3C0.1 23.6 -0.5 26.6 0.3 30.1C1.1 31.9 2.6 33 4.5 33H25.5C27.4 33 28.9 31.9 29.7 30.1C30.5 26.6 29.9 23.6 27.5 21.3C25.1 19 22 17.6 18.5 17.3V14.7C21.5 14.1 24.1 12.7 26.1 10.4C28.1 8.1 29.4 5.3 30 2.2C26.8 3.8 23.8 4.6 21.3 4.1C18.8 3.6 16.8 2.1 15 0Z" fill="white"/>
        </svg>
        <div className="flex flex-col text-white">
          <h1 className="text-5xl font-bold tracking-tight leading-none">nectar</h1>
          <p className="text-[12px] tracking-[0.25em] font-medium ml-1 text-white/90">online grocer</p>
        </div>
      </div>
    </div>
  );
};
