import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuthStore } from "../../stores/useAuthStore";

export const SignUpScreen: React.FC = () => {
  const navigate = useNavigate();
  const signup = useAuthStore((state) => state.signup);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);
      const success = await signup(name, email);
      if (success) {
        navigate("/home");
      } else {
        setError("Failed to create account. Please try again.");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 bg-white flex flex-col p-6 min-h-screen md:min-h-[650px] justify-between">
      <div className="space-y-8">
        {/* Nectar logo centering */}
        <div className="flex justify-center pt-8">
          <svg width="48" height="53" viewBox="0 0 30 33" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 0C13.2 2.1 11.2 3.6 8.7 4.1C6.2 4.6 3.2 3.8 0 2.2C0.6 5.3 1.9 8.1 3.9 10.4C5.9 12.7 8.5 14.1 11.5 14.7V17.3C8 17.6 4.9 19 2.5 21.3C0.1 23.6 -0.5 26.6 0.3 30.1C1.1 31.9 2.6 33 4.5 33H25.5C27.4 33 28.9 31.9 29.7 30.1C30.5 26.6 29.9 23.6 27.5 21.3C25.1 19 22 17.6 18.5 17.3V14.7C21.5 14.1 24.1 12.7 26.1 10.4C28.1 8.1 29.4 5.3 30 2.2C26.8 3.8 23.8 4.6 21.3 4.1C18.8 3.6 16.8 2.1 15 0Z" fill="#53B175"/>
          </svg>
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-brandDark">Sign Up</h2>
          <p className="text-sm text-brandGray">Enter your credentials to continue</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Username field */}
          <div className="space-y-2 border-b border-borderGray pb-2 focus-within:border-primary transition-colors">
            <label className="text-[12px] font-semibold text-brandGray uppercase tracking-wider block">
              Username
            </label>
            <input
              type="text"
              placeholder="Ahad"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-transparent text-base text-brandDark focus:outline-none placeholder-gray-300"
              required
            />
          </div>

          {/* Email field */}
          <div className="space-y-2 border-b border-borderGray pb-2 focus-within:border-primary transition-colors">
            <label className="text-[12px] font-semibold text-brandGray uppercase tracking-wider block">
              Email
            </label>
            <input
              type="email"
              placeholder="customer@nectar.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent text-base text-brandDark focus:outline-none placeholder-gray-300"
              required
            />
          </div>

          {/* Password field */}
          <div className="space-y-2 border-b border-borderGray pb-2 focus-within:border-primary transition-colors relative">
            <label className="text-[12px] font-semibold text-brandGray uppercase tracking-wider block">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent text-base text-brandDark focus:outline-none placeholder-gray-300 pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 bottom-2 text-brandGray hover:text-brandDark"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <div className="text-[12px] text-brandGray leading-normal">
            By continuing you agree to our{" "}
            <span className="text-primary cursor-pointer hover:underline">Terms of Service</span> and{" "}
            <span className="text-primary cursor-pointer hover:underline">Privacy Policy</span>.
          </div>
        </form>
      </div>

      <div className="space-y-6 pt-6">
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 px-6 rounded-2xl flex items-center justify-center space-x-2 transition-all duration-300 transform active:scale-95 shadow-md disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          {loading ? (
            <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
          ) : (
            <span>Sign Up</span>
          )}
        </button>

        <p className="text-center text-xs font-semibold text-brandDark">
          Already have an account?{" "}
          <Link to="/login" className="text-primary hover:underline">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
};
