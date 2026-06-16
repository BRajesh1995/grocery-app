import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { useAuthStore } from "../../stores/useAuthStore";

const ZONES = ["Banasree", "Gulshan", "Banani", "Dhanmondi", "Uttara"];
const AREAS = {
  Banasree: ["Block A", "Block B", "Block C", "Block D"],
  Gulshan: ["Gulshan 1", "Gulshan 2"],
  Banani: ["Road 11", "Chairman Bari", "Kakoli"],
  Dhanmondi: ["Road 27", "Road 32", "Jigatola"],
  Uttara: ["Sector 1", "Sector 3", "Sector 7", "Sector 11"]
};

export const LocationSelectionScreen: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, setLocation } = useAuthStore();
  
  const [selectedZone, setSelectedZone] = useState("");
  const [selectedArea, setSelectedArea] = useState("");

  const handleZoneChange = (zone: string) => {
    setSelectedZone(zone);
    setSelectedArea(""); // Clear area when zone changes
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedZone && selectedArea) {
      setLocation(selectedZone, selectedArea);
      if (isAuthenticated) {
        navigate("/home");
      } else {
        navigate("/login");
      }
    }
  };

  const activeAreas = selectedZone ? AREAS[selectedZone as keyof typeof AREAS] : [];

  return (
    <div className="flex-1 bg-white flex flex-col p-6 min-h-screen md:min-h-[600px] justify-between">
      <div className="space-y-6">
        {/* Back Button */}
        <button
          onClick={() => navigate("/verification")}
          className="p-1 rounded-full text-brandDark hover:bg-gray-100 w-max"
        >
          <ChevronLeft size={28} />
        </button>

        {/* Map Illustration */}
        <div className="flex justify-center py-4">
          <div className="h-44 w-44 rounded-full bg-primary-light/20 flex items-center justify-center text-primary shadow-inner">
            <svg width="84" height="84" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" fill="rgba(83,177,117,0.1)"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
          </div>
        </div>

        <div className="text-center space-y-2 max-w-sm mx-auto">
          <h2 className="text-2xl font-bold text-brandDark">
            Select Your Location
          </h2>
          <p className="text-sm text-brandGray">
            Sourced products will change depending on your zone and delivery area
          </p>
        </div>

        {/* Dropdowns Form */}
        <form onSubmit={handleSubmit} className="space-y-6 pt-4 max-w-sm mx-auto">
          {/* Zone Selector */}
          <div className="space-y-2 border-b border-borderGray pb-2">
            <label className="text-[12px] font-semibold text-brandGray uppercase tracking-wider block">
              Your Zone
            </label>
            <select
              value={selectedZone}
              onChange={(e) => handleZoneChange(e.target.value)}
              className="w-full bg-transparent text-base font-medium text-brandDark focus:outline-none cursor-pointer"
              required
            >
              <option value="" disabled>Select your zone</option>
              {ZONES.map((zone) => (
                <option key={zone} value={zone}>{zone}</option>
              ))}
            </select>
          </div>

          {/* Area Selector */}
          <div className="space-y-2 border-b border-borderGray pb-2">
            <label className="text-[12px] font-semibold text-brandGray uppercase tracking-wider block">
              Your Area
            </label>
            <select
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              disabled={!selectedZone}
              className={`w-full bg-transparent text-base font-medium text-brandDark focus:outline-none cursor-pointer ${
                !selectedZone ? "text-gray-300" : ""
              }`}
              required
            >
              <option value="" disabled>Select your area</option>
              {activeAreas.map((area) => (
                <option key={area} value={area}>{area}</option>
              ))}
            </select>
          </div>
        </form>
      </div>

      <div className="pt-6 max-w-sm mx-auto w-full">
        <button
          onClick={handleSubmit}
          disabled={!selectedZone || !selectedArea}
          className={`w-full font-semibold py-4 px-6 rounded-2xl transition-all duration-300 transform active:scale-95 shadow-md ${
            selectedZone && selectedArea
              ? "bg-primary text-white hover:bg-primary-dark cursor-pointer"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          Submit
        </button>
      </div>
    </div>
  );
};
