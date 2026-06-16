import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAuthStore } from "../../stores/useAuthStore";

const COUNTRIES = [
  { code: "US", flag: "🇺🇸", dial: "+1", name: "United States" },
  { code: "IN", flag: "🇮🇳", dial: "+91", name: "India" },
  { code: "BD", flag: "🇧🇩", dial: "+880", name: "Bangladesh" },
  { code: "GB", flag: "🇬🇧", dial: "+44", name: "United Kingdom" },
];

export const PhoneNumberScreen: React.FC = () => {
  const navigate = useNavigate();
  const setPhoneNumber = useAuthStore((state) => state.setPhoneNumber);
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("US");

  const currentCountry = COUNTRIES.find((c) => c.code === country) || COUNTRIES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim().length >= 7) {
      setPhoneNumber(currentCountry.dial + " " + phone);
      navigate("/verification");
    }
  };

  return (
    <div className="flex-1 bg-white flex flex-col p-6 min-h-screen md:min-h-[500px] justify-between">
      <div className="space-y-8">
        {/* Back Button */}
        <button
          onClick={() => navigate("/signin-choice")}
          className="p-1 rounded-full text-brandDark hover:bg-gray-100 w-max"
        >
          <ChevronLeft size={28} />
        </button>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-brandDark">
            Enter your mobile number
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="text-[12px] font-semibold text-brandGray uppercase tracking-wider block">
              Mobile Number
            </label>
            <div className="flex items-center space-x-2 border-b border-borderGray pb-3 focus-within:border-primary transition-colors">
              {/* Responsive Dropdown Country Selector */}
              <div className="relative flex items-center bg-gray-50 rounded-xl px-3 py-1.5 border border-borderGray hover:border-primary cursor-pointer transition-colors select-none">
                <span className="text-lg mr-1.5">{currentCountry.flag}</span>
                <span className="text-sm font-semibold text-brandDark mr-1.5">{currentCountry.dial}</span>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.flag} {c.dial} ({c.name})
                    </option>
                  ))}
                </select>
                <span className="text-[9px] text-brandGray">▼</span>
              </div>
              
              <input
                type="tel"
                placeholder="555 0123"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").substring(0, 10))}
                maxLength={10}
                className="flex-1 text-lg font-medium text-brandDark focus:outline-none placeholder-gray-300 ml-2"
                autoFocus
                required
              />
            </div>
          </form>
        </div>
      </div>

      {/* Floating Next Button at bottom right */}
      <div className="flex justify-end pt-6">
        <button
          onClick={handleSubmit}
          disabled={phone.trim().length < 7}
          className={`h-16 w-16 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-all duration-300 ${
            phone.trim().length >= 7
              ? "bg-primary text-white hover:bg-primary-dark cursor-pointer"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          <ChevronRight size={32} />
        </button>
      </div>
    </div>
  );
};
