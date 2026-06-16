import React from "react";
import { useNavigate } from "react-router-dom";
import { User as UserIcon, MapPin, CreditCard, Ticket, Bell, HelpCircle, Info, LogOut } from "lucide-react";
import { useAuthStore } from "../../stores/useAuthStore";
import { useToastStore } from "../../stores/useToastStore";

export const ProfileScreen: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const showToast = useToastStore((state) => state.showToast);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const menuItems = [
    { label: "My Details", sub: "Manage email and name", icon: UserIcon, action: () => showToast(`${user?.name ?? "User"} · ${user?.email ?? "—"}`, "info") },
    { label: "Delivery Address", sub: user?.area ? `${user.area}, ${user.zone}` : "Select Address", icon: MapPin, action: () => navigate("/select-location") },
    { label: "Payment Methods", sub: "Visa ending in 4242", icon: CreditCard, action: () => showToast("Payment methods management coming soon!", "info") },
    { label: "Promo Code", sub: "Active: NECTAR10", icon: Ticket, action: () => showToast("Use code 'NECTAR10' at checkout for 10% off! 🎉", "info") },
    { label: "Notifications", sub: "Enabled", icon: Bell, action: () => showToast("Notification preferences updated!") },
    { label: "Help & FAQ", sub: "Customer support", icon: HelpCircle, action: () => showToast("Connecting you to customer support...", "info") },
    { label: "About", sub: "Nectar App v1.0.0", icon: Info, action: () => showToast("Nectar Grocery Delivery v1.0.0 · Built with Vite + React + TS + Zustand", "info") }
  ];

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header Profile Section */}
      <div className="flex items-center space-x-4 border-b border-borderGray pb-6">
        <div className="h-16 w-16 md:h-20 md:w-20 rounded-full bg-primary-light flex items-center justify-center text-primary font-bold text-2xl shadow-sm">
          {user?.name ? user.name[0].toUpperCase() : "U"}
        </div>
        <div className="space-y-1">
          <h2 className="text-xl md:text-2xl font-bold text-brandDark">
            {user?.name || "Nectar Customer"}
          </h2>
          <p className="text-xs md:text-sm text-brandGray">
            {user?.email || "customer@nectar.com"}
          </p>
        </div>
      </div>

      {/* Profile menu links list */}
      <div className="divide-y divide-borderGray bg-white border border-borderGray rounded-2xl overflow-hidden shadow-sm">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              onClick={item.action}
              className="flex items-center justify-between p-4 hover:bg-gray-50 cursor-pointer transition-colors group"
            >
              <div className="flex items-center space-x-4">
                <Icon size={20} className="text-brandDark group-hover:text-primary transition-colors" />
                <div className="text-left">
                  <h3 className="font-bold text-sm text-brandDark leading-snug">
                    {item.label}
                  </h3>
                  <p className="text-xs text-brandGray font-medium mt-0.5">
                    {item.sub}
                  </p>
                </div>
              </div>
              <span className="text-brandGray group-hover:text-brandDark font-bold text-lg select-none">&gt;</span>
            </div>
          );
        })}
      </div>

      {/* Log out action */}
      <div className="pt-4 pb-8">
        <button
          onClick={handleLogout}
          className="w-full bg-[#F2F3F2] hover:bg-red-50 text-red-500 font-bold py-4 rounded-2xl transition-colors flex items-center justify-center space-x-2 border border-transparent hover:border-red-200"
        >
          <LogOut size={18} />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
};
