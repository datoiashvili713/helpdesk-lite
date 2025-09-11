import React, { useState, useEffect, useRef } from "react";

export default function TicketFilters({ filters, onFiltersChange, users }) {
  const [searchValue, setSearchValue] = useState(filters.q);
  const searchRef = useRef(null);

  useEffect(() => {
    setSearchValue(filters.q);
  }, [filters.q]);

  const handleSearchChange = (value) => {
    setSearchValue(value);
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onFiltersChange({ q: searchValue });
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchValue, onFiltersChange]);

  const hasActiveFilters =
    filters.q !== "" ||
    filters.status !== "all" ||
    filters.assigneeId !== "all";

  const clearFilters = () => {
    setSearchValue("");
    onFiltersChange({
      q: "",
      status: "all",
      assigneeId: "all",
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label
            htmlFor="search-input"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Search
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg
                className="h-4 w-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              id="search-input"
              ref={searchRef}
              type="text"
              placeholder="Search tickets..."
              value={searchValue}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              onFocus={(e) => {
                e.stopPropagation();
              }}
              aria-label="Search tickets by title or description"
              aria-describedby="search-help"
            />
          </div>
          <div id="search-help" className="text-xs text-gray-500 mt-1">
            Search by ticket title or description
          </div>
        </div>

        <div>
          <label
            htmlFor="status-select"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Status
          </label>
          <select
            id="status-select"
            value={filters.status}
            onChange={(e) => onFiltersChange({ status: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="ack">Acknowledged</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="assignee-select"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Assignee
          </label>
          <select
            id="assignee-select"
            value={filters.assigneeId}
            onChange={(e) => onFiltersChange({ assigneeId: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Assignees</option>
            <option value="unassigned">Unassigned</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={clearFilters}
          disabled={!hasActiveFilters}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
            hasActiveFilters
              ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
              : "bg-gray-50 text-gray-400 cursor-not-allowed"
          }`}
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
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
          Clear Filters
        </button>
      </div>
    </div>
  );
}
