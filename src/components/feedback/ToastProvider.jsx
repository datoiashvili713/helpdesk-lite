import React, { useEffect, useRef } from "react";
import { useUI } from "../../store/ui.js";
import { cn } from "../../lib/utils.js";

export default function ToastProvider() {
  const { toasts, removeToast } = useUI();
  const liveRef = useRef(null);

  useEffect(() => {
    const last = toasts[toasts.length - 1];
    if (last && liveRef.current) {
      liveRef.current.textContent = last.description
        ? `${last.title}. ${last.description}`
        : last.title;
    }
  }, [toasts]);

  useEffect(() => {
    const timers = toasts.map((toast) =>
      setTimeout(() => removeToast(toast.id), 3000)
    );

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [toasts, removeToast]);

  return (
    <>
      <div
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
        ref={liveRef}
      ></div>
      <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 space-y-3">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(
              "bg-white border border-gray-200 rounded-xl shadow-lg p-4 min-w-80 animate-fade-in",
              {
                "border-blue-400": toast.type === "info",
                "border-yellow-400": toast.type === "warning",
                "border-red-400": toast.type === "error",
                "border-green-400": toast.type === "success",
              }
            )}
            role="status"
            aria-live="polite"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{toast.title}</h3>
                {toast.description && (
                  <p className="text-sm text-gray-700 mt-1">
                    {toast.description}
                  </p>
                )}
                {toast.action && (
                  <button
                    onClick={() => {
                      toast.action();
                      removeToast(toast.id);
                    }}
                    className="mt-2 text-sm text-blue-600 hover:text-blue-800 underline"
                  >
                    Undo
                  </button>
                )}
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="ml-4 text-gray-400 hover:text-gray-600 focus:outline-none"
                aria-label="Close toast"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
