"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useEffect,
} from "react";
import { CheckCircle2, XCircle, AlertCircle, Info, X } from "lucide-react";

// ── Types ──────────────────────────────────────────────────────────────
type ToastType = "success" | "error" | "warning" | "info";

interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

interface ToastContextType {
  toast: (message: string, type?: ToastType, duration?: number) => void;
  success: (message: string, duration?: number) => void;
  error: (message: string, duration?: number) => void;
  warning: (message: string, duration?: number) => void;
  info: (message: string, duration?: number) => void;
}

// ── Context ────────────────────────────────────────────────────────────
const ToastContext = createContext<ToastContextType | null>(null);

// ── Config ─────────────────────────────────────────────────────────────
const config: Record<ToastType, { icon: React.ElementType; bg: string; border: string; text: string; icon_color: string }> = {
  success: {
    icon: CheckCircle2,
    bg: "bg-white",
    border: "border-emerald-100",
    text: "text-gray-800",
    icon_color: "text-emerald-500",
  },
  error: {
    icon: XCircle,
    bg: "bg-white",
    border: "border-red-100",
    text: "text-gray-800",
    icon_color: "text-red-500",
  },
  warning: {
    icon: AlertCircle,
    bg: "bg-white",
    border: "border-amber-100",
    text: "text-gray-800",
    icon_color: "text-amber-500",
  },
  info: {
    icon: Info,
    bg: "bg-white",
    border: "border-blue-100",
    text: "text-gray-800",
    icon_color: "text-blue-500",
  },
};

// ── Single Toast Item ──────────────────────────────────────────────────
function ToastItem({
  toast,
  onRemove,
}: {
  toast: Toast;
  onRemove: (id: string) => void;
}) {
  const { icon: Icon, bg, border, text, icon_color } = config[toast.type];
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const duration = toast.duration ?? 3500;

  const dismiss = useCallback(() => {
    setLeaving(true);
    setTimeout(() => onRemove(toast.id), 300);
  }, [toast.id, onRemove]);

  // enter
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(t);
  }, []);

  // auto-dismiss
  useEffect(() => {
    const t = setTimeout(dismiss, duration);
    return () => clearTimeout(t);
  }, [dismiss, duration]);

  return (
    <div
      className={`
        flex items-start gap-3 w-full max-w-sm px-4 py-3.5
        ${bg} border ${border} rounded-2xl
        shadow-lg shadow-black/[0.06]
        transition-all duration-300 ease-out
        ${visible && !leaving
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-2 scale-95"
        }
      `}
    >
      {/* Icon */}
      <Icon className={`size-4 shrink-0 mt-0.5 ${icon_color}`} />

      {/* Message */}
      <p className={`flex-1 text-sm font-base leading-snug ${text}`}>
        {toast.message}
      </p>

      {/* Dismiss */}
      <button
        onClick={dismiss}
        className="shrink-0 text-gray-300 hover:text-gray-500 transition mt-0.5"
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}

// ── Provider + Renderer ────────────────────────────────────────────────
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const counterRef = useRef(0);

  const remove = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const add = useCallback(
    (message: string, type: ToastType = "info", duration?: number) => {
      const id = `toast-${++counterRef.current}`;
      setToasts((prev) => [...prev, { id, type, message, duration }]);
    },
    []
  );

  const ctx: ToastContextType = {
    toast: add,
    success: (msg, dur) => add(msg, "success", dur),
    error: (msg, dur) => add(msg, "error", dur),
    warning: (msg, dur) => add(msg, "warning", dur),
    info: (msg, dur) => add(msg, "info", dur),
  };

  return (
    <ToastContext.Provider value={ctx}>
      {children}

      {/* Portal — bottom-right on desktop, bottom-center on mobile */}
      <div className="fixed z-[9999] flex flex-col gap-2 pointer-events-none
        bottom-20 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-sm
        md:bottom-6 md:right-5 md:left-auto md:translate-x-0 md:w-auto
      ">
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto">
            <ToastItem toast={t} onRemove={remove} />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// ── Hook ───────────────────────────────────────────────────────────────
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}