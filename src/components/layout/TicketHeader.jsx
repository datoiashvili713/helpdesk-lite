import React from "react";
import { formatRelativeTime } from "../../lib/utils.js";

export default function TicketHeader({
  id,
  finalTicket,
  isAutoSaving,
  onBack,
  onDelete,
  isDeleting,
}) {
  return (
    <div className="flex items-center justify-between mb-8 pb-8 border-b border-slate-200/50">
      <div className="flex items-center gap-6">
        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
          <span className="text-white font-bold text-xl">#{id}</span>
        </div>
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent mb-2">
            Ticket #{id}
          </h1>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
              <span className="font-medium">Created:</span>
              <span>
                {new Date(
                  finalTicket.createdAt || finalTicket.updatedAt
                ).toLocaleString()}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
              <span className="font-medium">Updated:</span>
              <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-medium">
                {formatRelativeTime(finalTicket.updatedAt)}
              </span>
              {isAutoSaving && (
                <div className="flex items-center gap-2 text-indigo-600">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></div>
                  <span className="text-xs font-medium">Auto-saving...</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="flex gap-3">
        <button
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium rounded-xl border border-slate-300 bg-white/50 text-slate-600 hover:bg-slate-50 hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200 shadow-sm hover:shadow-md"
          onClick={onBack}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            />
          </svg>
          Back to Tickets
        </button>
        <button
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium rounded-xl border border-red-200 bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
          onClick={onDelete}
          disabled={isDeleting}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
          {isDeleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </div>
  );
}
