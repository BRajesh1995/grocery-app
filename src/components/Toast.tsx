import React, { useEffect, useState } from "react";
import { CheckCircle, XCircle, Info, X } from "lucide-react";
import { useToastStore, ToastType } from "../stores/useToastStore";

const icons: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle size={18} className="text-green-500 flex-shrink-0" />,
  error: <XCircle size={18} className="text-red-500 flex-shrink-0" />,
  info: <Info size={18} className="text-blue-500 flex-shrink-0" />,
};

const barColors: Record<ToastType, string> = {
  success: "bg-green-500",
  error: "bg-red-500",
  info: "bg-blue-500",
};

interface ToastItemProps {
  id: string;
  message: string;
  type: ToastType;
}

const ToastItem: React.FC<ToastItemProps> = ({ id, message, type }) => {
  const removeToast = useToastStore((state) => state.removeToast);
  const [visible, setVisible] = useState(false);

  // Trigger enter animation on mount
  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
    // Start exit animation just before auto-dismiss
    const exitTimer = setTimeout(() => setVisible(false), 2600);
    return () => clearTimeout(exitTimer);
  }, []);

  return (
    <div
      className={`relative flex items-center gap-3 bg-white border border-gray-100 rounded-2xl px-4 py-3 shadow-xl max-w-sm w-full overflow-hidden transition-all duration-300 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
      role="alert"
      aria-live="polite"
    >
      {/* Coloured progress bar at bottom */}
      <div
        className={`absolute bottom-0 left-0 h-0.5 ${barColors[type]} animate-shrink`}
      />

      {icons[type]}

      <p className="text-sm font-semibold text-brandDark flex-1">{message}</p>

      <button
        onClick={() => removeToast(id)}
        className="p-0.5 rounded-full text-brandGray hover:text-brandDark transition-colors"
        aria-label="Dismiss notification"
      >
        <X size={14} />
      </button>
    </div>
  );
};

export const ToastContainer: React.FC = () => {
  const toasts = useToastStore((state) => state.toasts);

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-2 items-center md:bottom-8 md:right-6 md:left-auto md:translate-x-0 md:items-end"
      aria-label="Notifications"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} {...toast} />
      ))}
    </div>
  );
};
