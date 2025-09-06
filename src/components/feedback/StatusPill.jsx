import React from "react";

export function StatusPill({ value, size = "md" }) {
  const getStatusConfig = (status) => {
    switch (status) {
      case "open":
        return {
          label: "Open",
          icon: (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          ),
          className:
            "bg-gradient-to-r from-red-50 to-red-100 text-red-700 border-red-200 shadow-red-100/50",
          dotColor: "bg-red-500",
          glowColor: "shadow-red-500/25",
        };
      case "ack":
        return {
          label: "Acknowledged",
          icon: (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3 3a1 1 0 01-1.414 0l-1.5-1.5a1 1 0 011.414-1.414L9 10.586l2.293-2.293a1 1 0 011.414 1.414z"
                clipRule="evenodd"
              />
            </svg>
          ),
          className:
            "bg-gradient-to-r from-amber-50 to-yellow-100 text-amber-700 border-amber-200 shadow-amber-100/50",
          dotColor: "bg-amber-500",
          glowColor: "shadow-amber-500/25",
        };
      case "resolved":
        return {
          label: "Resolved",
          icon: (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          ),
          className:
            "bg-gradient-to-r from-emerald-50 to-green-100 text-emerald-700 border-emerald-200 shadow-emerald-100/50",
          dotColor: "bg-emerald-500",
          glowColor: "shadow-emerald-500/25",
        };
      default:
        return {
          label: "Open",
          icon: (
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          ),
          className:
            "bg-gradient-to-r from-red-50 to-red-100 text-red-700 border-red-200 shadow-red-100/50",
          dotColor: "bg-red-500",
          glowColor: "shadow-red-500/25",
        };
    }
  };

  const sizeClasses = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  };

  const { className, label, icon, dotColor, glowColor } =
    getStatusConfig(value);

  return (
    <span
      className={`
        inline-flex items-center gap-2 rounded-full font-medium border shadow-sm
        transition-all duration-200 hover:shadow-md hover:scale-105
        ${className} ${sizeClasses[size]}
      `}
      aria-label={`Status: ${label}`}
    >
      <div className={`relative flex items-center justify-center`}>
        <div className={`w-2 h-2 rounded-full ${dotColor} animate-pulse`}></div>
        <div
          className={`absolute inset-0 w-2 h-2 rounded-full ${dotColor} ${glowColor} blur-sm opacity-50`}
        ></div>
      </div>
      <span className="font-semibold">{label}</span>
      <div className="opacity-70">{icon}</div>
    </span>
  );
}
