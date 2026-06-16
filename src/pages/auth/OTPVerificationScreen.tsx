import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useToastStore } from "../../stores/useToastStore";

export const OTPVerificationScreen: React.FC = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState(["", "", "", ""]);
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);
  const showToast = useToastStore((state) => state.showToast);

  // Focus the first input on load
  useEffect(() => {
    if (inputsRef.current[0]) {
      inputsRef.current[0].focus();
    }
  }, []);

  const handleChange = (index: number, value: string) => {
    const numericValue = value.replace(/\D/g, "");
    if (!numericValue) {
      const newCode = [...code];
      newCode[index] = "";
      setCode(newCode);
      return;
    }

    const newCode = [...code];
    newCode[index] = numericValue.substring(numericValue.length - 1);
    setCode(newCode);

    // Focus next element if available
    if (index < 3 && inputsRef.current[index + 1]) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      // Focus previous element on backspace if current is empty
      const newCode = [...code];
      newCode[index - 1] = "";
      setCode(newCode);
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/\D/g, "").substring(0, 4);
    if (pastedData) {
      const pastedArray = pastedData.split("");
      const newCode = [...code];
      pastedArray.forEach((char, idx) => {
        newCode[idx] = char;
        if (inputsRef.current[idx]) {
          inputsRef.current[idx]!.value = char;
        }
      });
      setCode(newCode);
      const focusIndex = Math.min(pastedArray.length, 3);
      inputsRef.current[focusIndex]?.focus();
    }
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const fullCode = code.join("");
    if (fullCode.length === 4) {
      // Direct pass for local testing
      navigate("/select-location");
    }
  };

  const isComplete = code.every((char) => char !== "");

  return (
    <div className="flex-1 bg-white flex flex-col p-6 min-h-screen md:min-h-[500px] justify-between">
      <div className="space-y-8">
        {/* Back Button */}
        <button
          onClick={() => navigate("/phone-number")}
          className="p-1 rounded-full text-brandDark hover:bg-gray-100 w-max"
          aria-label="Go back"
        >
          <ChevronLeft size={28} />
        </button>

        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-brandDark">
            Enter your 4-digit code
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <label className="text-[12px] font-semibold text-brandGray uppercase tracking-wider block">
              Code
            </label>
            <div className="flex justify-between max-w-xs">
              {code.map((char, index) => (
                <input
                  key={index}
                  type="text"
                  pattern="[0-9]*"
                  inputMode="numeric"
                  maxLength={1}
                  value={char}
                  ref={(el) => { inputsRef.current[index] = el; }}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  className="w-12 h-14 text-center text-2xl font-semibold border-b-2 border-borderGray focus:border-primary focus:outline-none transition-colors mr-2"
                  required
                />
              ))}
            </div>
          </form>
        </div>
      </div>

      <div className="flex justify-between items-center pt-6">
        <button
          onClick={() => {
            showToast("A new verification code has been sent! 📧", "info");
            setCode(["", "", "", ""]);
            inputsRef.current[0]?.focus();
          }}
          className="text-primary hover:text-primary-dark font-medium text-sm transition-colors"
          aria-label="Resend verification code"
        >
          Resend Code
        </button>

        {/* Floating Next Button */}
        <button
          onClick={() => handleSubmit()}
          disabled={!isComplete}
          className={`h-16 w-16 rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-all duration-300 ${
            isComplete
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
