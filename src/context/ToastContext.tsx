import React, {
  useState,
  type ReactNode,
  createContext,
  useCallback,
  useContext,
} from "react";
import type { Toast } from "../types/types";
import { ToastItem } from "../components/ToastItem";

type ToastContextValue = {
  addToast: (toast: Omit<Toast, "id">) => void;
  removeToast: (id: string) => void;
};
const ToastContext = createContext<ToastContextValue | null>(null);
export const ToastProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((toast: Omit<Toast, "id">) => {
    setToasts((prev) => {
      const existing = prev.find(
        (p) => p.message === toast.message && p.type === toast.type,
      );

      if (existing) {
        return prev.map((t) => {
          return t.id === existing.id
            ? { ...t, resetKey: (t.resetKey ?? 0) + 1 }
            : t;
        });
      }

      return [...prev, { ...toast, id: crypto.randomUUID(), resetKey: 0 }];
    });
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((p) => p.filter((t) => t.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={{ addToast, removeToast }}>
      {children}
      <div className="toast-list">
        {toasts.map((toast) => (
          <ToastItem toast={toast} onRemove={removeToast} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("используйте только внутри Provider");
  }
  return context;
};
