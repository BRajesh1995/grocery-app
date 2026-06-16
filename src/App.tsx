import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import { useAuthStore } from "./stores/useAuthStore";

// Import Auth Pages
import { SplashScreen } from "./pages/auth/SplashScreen";
import { OnboardingScreen } from "./pages/auth/OnboardingScreen";
import { SignInSelection } from "./pages/auth/SignInSelection";
import { PhoneNumberScreen } from "./pages/auth/PhoneNumberScreen";
import { OTPVerificationScreen } from "./pages/auth/OTPVerificationScreen";
import { LocationSelectionScreen } from "./pages/auth/LocationSelectionScreen";
import { LoginScreen } from "./pages/auth/LoginScreen";
import { SignUpScreen } from "./pages/auth/SignUpScreen";

// Import Main App Pages
import { HomeScreen } from "./pages/main/HomeScreen";
import { ExploreScreen } from "./pages/main/ExploreScreen";
import { CategoryListingScreen } from "./pages/main/CategoryListingScreen";
import { ProductDetailsScreen } from "./pages/main/ProductDetailsScreen";
import { FavoritesScreen } from "./pages/main/FavoritesScreen";
import { CartScreen } from "./pages/main/CartScreen";
import { ProfileScreen } from "./pages/main/ProfileScreen";

// Import Checkout Pages
import { OrderSuccessScreen } from "./pages/checkout/OrderSuccessScreen";
import { OrderFailureScreen } from "./pages/checkout/OrderFailureScreen";

// Protected Route wrapper check
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, hasSelectedLocation } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!hasSelectedLocation) {
    return <Navigate to="/select-location" replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Auth & Onboarding Routes */}
          <Route path="/" element={<Navigate to="/splash" replace />} />
          <Route path="/splash" element={<SplashScreen />} />
          <Route path="/onboarding" element={<OnboardingScreen />} />
          <Route path="/signin-choice" element={<SignInSelection />} />
          <Route path="/phone-number" element={<PhoneNumberScreen />} />
          <Route path="/verification" element={<OTPVerificationScreen />} />
          <Route path="/select-location" element={
            // Require login before location, or allow accessing it during onboarding
            <LocationSelectionScreen />
          } />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/signup" element={<SignUpScreen />} />

          {/* Main Application Protected Routes */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <HomeScreen />
              </ProtectedRoute>
            }
          />
          <Route
            path="/explore"
            element={
              <ProtectedRoute>
                <ExploreScreen />
              </ProtectedRoute>
            }
          />
          <Route
            path="/category/:categoryPath"
            element={
              <ProtectedRoute>
                <CategoryListingScreen />
              </ProtectedRoute>
            }
          />
          <Route
            path="/product/:productId"
            element={
              <ProtectedRoute>
                <ProductDetailsScreen />
              </ProtectedRoute>
            }
          />
          <Route
            path="/favorites"
            element={
              <ProtectedRoute>
                <FavoritesScreen />
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <CartScreen />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfileScreen />
              </ProtectedRoute>
            }
          />

          {/* Checkout Outcomes */}
          <Route
            path="/checkout-success"
            element={
              <ProtectedRoute>
                <OrderSuccessScreen />
              </ProtectedRoute>
            }
          />
          <Route
            path="/checkout-failure"
            element={
              <ProtectedRoute>
                <OrderFailureScreen />
              </ProtectedRoute>
            }
          />

          {/* Fallback redirect */}
          <Route path="*" element={<Navigate to="/home" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
