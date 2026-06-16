import React from "react";
import { useLocation } from "react-router-dom";
import { BottomNavigation } from "./BottomNavigation";
import { DesktopHeader } from "./DesktopHeader";
import { ToastContainer } from "./Toast";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const path = location.pathname;

  // Determine if this is an authentication or onboarding route
  const isAuthRoute =
    path === "/" ||
    path === "/splash" ||
    path === "/onboarding" ||
    path === "/login" ||
    path === "/signup" ||
    path === "/select-location" ||
    path === "/verification" ||
    path === "/phone-number" ||
    path === "/signin-choice";

  if (isAuthRoute) {
    // If it's a full-screen route like splash, show it directly full bleed
    if (path === "/" || path === "/splash") {
      return (
        <div className="min-h-screen w-full bg-white flex flex-col no-scrollbar overflow-x-hidden">
          <div className="flex-1 flex flex-col">
            {children}
          </div>
          <ToastContainer />
        </div>
      );
    }

    // Otherwise, show split-screen on desktop, and clean full-bleed on mobile (no phone mockup)
    return (
      <div className="min-h-screen w-full bg-white flex flex-col md:flex-row no-scrollbar overflow-x-hidden">
        {/* Left Side: Brand Panel (Desktop only) */}
        <div className="hidden md:flex md:w-1/2 lg:w-3/5 bg-cover bg-center relative flex-col justify-between p-12 text-white bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&auto=format&fit=crop&q=80')]">
          {/* Gradient Green Overlay for premium look */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/95 via-primary/80 to-black/70 pointer-events-none" />
          
          <div className="relative z-10 flex items-center space-x-3">
            <svg width="40" height="44" viewBox="0 0 30 33" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 0C13.2 2.1 11.2 3.6 8.7 4.1C6.2 4.6 3.2 3.8 0 2.2C0.6 5.3 1.9 8.1 3.9 10.4C5.9 12.7 8.5 14.1 11.5 14.7V17.3C8 17.6 4.9 19 2.5 21.3C0.1 23.6 -0.5 26.6 0.3 30.1C1.1 31.9 2.6 33 4.5 33H25.5C27.4 33 28.9 31.9 29.7 30.1C30.5 26.6 29.9 23.6 27.5 21.3C25.1 19 22 17.6 18.5 17.3V14.7C21.5 14.1 24.1 12.7 26.1 10.4C28.1 8.1 29.4 5.3 30 2.2C26.8 3.8 23.8 4.6 21.3 4.1C18.8 3.6 16.8 2.1 15 0Z" fill="white"/>
            </svg>
            <span className="text-3xl font-extrabold tracking-tight">nectar</span>
          </div>

          <div className="relative z-10 space-y-4 max-w-lg">
            <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight">
              Get your groceries in as fast as one hour
            </h1>
            <p className="text-lg text-white/95 font-light">
              Fresh vegetables, organic fruits, daily essentials, and much more, delivered straight to your door.
            </p>
          </div>

          <div className="relative z-10 text-sm text-white/70">
            &copy; 2026 Nectar Online Grocery. All rights reserved.
          </div>
        </div>

        {/* Right Side: Auth Form */}
        <div className="flex-grow flex-1 flex flex-col justify-center items-center bg-white overflow-y-auto no-scrollbar md:p-8">
          <div className="w-full max-w-md md:max-w-lg min-h-screen md:min-h-0 md:h-auto md:shadow-lg md:border md:border-borderGray md:rounded-3xl bg-white overflow-hidden">
            {children}
          </div>
        </div>

        <ToastContainer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFCFC]">
      {/* 1. Desktop Shell */}
      <div className="hidden md:flex flex-col min-h-screen w-full">
        <DesktopHeader />
        <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8">
          {children}
        </main>
        
        {/* Desktop Footer */}
        <footer className="bg-white border-t border-borderGray py-8 mt-12 text-center text-sm text-brandGray">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-primary">nectar</span>
              <span>&copy; 2026 Online Grocery. All rights reserved.</span>
            </div>
            <div className="flex space-x-6">
              <span className="hover:text-primary cursor-pointer transition-colors">Privacy Policy</span>
              <span className="hover:text-primary cursor-pointer transition-colors">Terms of Service</span>
              <span className="hover:text-primary cursor-pointer transition-colors">Help Center</span>
            </div>
          </div>
        </footer>
      </div>

      {/* 2. Mobile Shell */}
      <div className="md:hidden flex flex-col min-h-screen bg-white w-full max-w-md mx-auto shadow-md border-x border-borderGray pb-20 relative">
        <main className="flex-1 overflow-y-auto no-scrollbar">
          {children}
        </main>
        <BottomNavigation />
      </div>
      <ToastContainer />
    </div>
  );
};
