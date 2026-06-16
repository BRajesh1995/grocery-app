import React from "react";
import { useNavigate } from "react-router-dom";
import { Mail } from "lucide-react";
import heroImage from "../../assets/hero.png";

export const SignInSelection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 bg-white flex flex-col justify-between min-h-screen md:min-h-[650px]">
      {/* Top Banner Image */}
      <div className="h-[300px] md:h-[200px] w-full relative overflow-hidden bg-white flex items-center justify-center pt-6">
        <img
          src={heroImage}
          alt="Grocery banner"
          className="w-full h-full object-contain"
        />
        {/* Visual blur overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />
      </div>

      {/* Choices Area */}
      <div className="px-6 pb-12 space-y-8 flex-1 flex flex-col justify-end">
        <div className="space-y-2 max-w-sm">
          <h2 className="text-2xl md:text-3xl font-bold leading-snug text-brandDark">
            Get your groceries<br />with nectar
          </h2>
        </div>

        {/* Clicking this phone number box routes to Phone number entry */}
        <div 
          onClick={() => navigate("/phone-number")}
          className="border-b border-borderGray pb-3 flex items-center space-x-3 cursor-pointer hover:border-primary transition-colors group"
        >
          <div className="flex items-center space-x-2">
            <span className="text-base font-semibold">🇺🇸</span>
            <span className="text-base font-semibold text-brandDark">+1</span>
          </div>
          <span className="text-base text-brandGray group-hover:text-brandDark flex-1">
            Enter mobile number...
          </span>
        </div>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-borderGray"></div>
          <span className="flex-shrink mx-4 text-brandGray text-[12px] uppercase tracking-wider font-semibold">
            or connect with social media
          </span>
          <div className="flex-grow border-t border-borderGray"></div>
        </div>

        <div className="space-y-4">
          {/* Social Buttons */}
          <button
            onClick={() => navigate("/phone-number")}
            className="w-full bg-[#5383EC] hover:bg-[#4372da] text-white font-semibold py-4 px-6 rounded-2xl flex items-center justify-center space-x-4 shadow-sm hover:shadow active:scale-95 transition-all duration-200"
          >
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="mr-2">
              <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.51 0-6.357-2.827-6.357-6.314s2.846-6.313 6.356-6.313c1.558 0 2.978.56 4.088 1.485l3.14-3.14C19.123 2.342 15.86 1.2 12.24 1.2 6.033 1.2 1 6.206 1 12.5s5.033 11.3 11.24 11.3c5.68 0 10.596-3.957 10.596-10.772 0-.6-.05-1.19-.166-1.743H12.24z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          <button
            onClick={() => navigate("/phone-number")}
            className="w-full bg-[#4A66AC] hover:bg-[#3b528a] text-white font-semibold py-4 px-6 rounded-2xl flex items-center justify-center space-x-4 shadow-sm hover:shadow active:scale-95 transition-all duration-200"
          >
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" className="mr-2">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            <span>Continue with Facebook</span>
          </button>

          <button
            onClick={() => navigate("/login")}
            className="w-full border border-borderGray hover:border-primary text-brandDark font-semibold py-4 px-6 rounded-2xl flex items-center justify-center space-x-4 hover:bg-primary-light/10 active:scale-95 transition-all duration-200"
          >
            <Mail size={20} className="text-brandGray group-hover:text-primary mr-2" />
            <span>Sign In with Email / Password</span>
          </button>
        </div>
      </div>
    </div>
  );
};
