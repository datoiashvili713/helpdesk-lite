import React, { useState, useEffect } from "react";
import { useUI } from "../../store/ui.js";

export default function ConflictBanner({
  localData,
  serverData,
  onAcceptServer,
  onKeepLocal,
  isVisible = false,
}) {
  const [isDismissed, setIsDismissed] = useState(false);
  const { addToast } = useUI();

  useEffect(() => {
    if (isVisible && !isDismissed) {
      addToast({
        title: "Data conflict detected",
        description:
          "This ticket was updated by someone else. Choose which version to keep.",
        type: "warning",
        duration: 0,
      });
    }
  }, [isVisible, isDismissed, addToast]);

  if (!isVisible || isDismissed) return null;

  const handleAcceptServer = () => {
    onAcceptServer?.(serverData);
    setIsDismissed(true);
    addToast({
      title: "Using server version",
      type: "info",
    });
  };

  const handleKeepLocal = () => {
    onKeepLocal?.(localData);
    setIsDismissed(true);
    addToast({
      title: "Keeping local changes",
      type: "info",
    });
  };

  return (
    <div
      className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4"
      role="alert"
      aria-live="assertive"
    >
      <div className="flex">
        <div className="flex-shrink-0">
          <svg
            className="h-5 w-5 text-yellow-400"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div className="ml-3 flex-1">
          <h3 className="text-sm font-medium text-yellow-800">
            Data Conflict Detected
          </h3>
          <div className="mt-2 text-sm text-yellow-700">
            <p>
              This ticket was updated by someone else while you were editing.
              Choose which version to keep:
            </p>
            <div className="mt-3 flex gap-3">
              <button
                onClick={handleAcceptServer}
                className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded text-sm font-medium hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              >
                Use Server Version
              </button>
              <button
                onClick={handleKeepLocal}
                className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded text-sm font-medium hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              >
                Keep Local Changes
              </button>
              <button
                onClick={() => setIsDismissed(true)}
                className="text-yellow-600 hover:text-yellow-800 text-sm font-medium"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
