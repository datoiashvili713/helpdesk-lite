import React from "react";

export default function SkipLinks() {
  const handleSkipToMain = (e) => {
    e.preventDefault();
    const mainContent = document.getElementById("main-content");
    if (mainContent) {
      mainContent.focus();
      mainContent.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSkipToFilters = (e) => {
    e.preventDefault();
    const filters = document.getElementById("ticket-filters");
    if (filters) {
      const firstInput = filters.querySelector("input, select, button");
      if (firstInput) {
        firstInput.focus();
        firstInput.scrollIntoView({ behavior: "smooth" });
      } else {
        filters.focus();
        filters.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const handleSkipToTickets = (e) => {
    e.preventDefault();
    const ticketsTable = document.getElementById("tickets-table");
    if (ticketsTable) {
      const table = ticketsTable.querySelector("[role='grid']");
      if (table) {
        table.focus();
        table.scrollIntoView({ behavior: "smooth" });
      } else {
        ticketsTable.focus();
        ticketsTable.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="sr-only focus-within:not-sr-only">
      <button
        onClick={handleSkipToMain}
        className="absolute top-4 left-4 z-50 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Skip to main content
      </button>
      <button
        onClick={handleSkipToFilters}
        className="absolute top-4 left-40 z-50 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Skip to filters
      </button>
      <button
        onClick={handleSkipToTickets}
        className="absolute top-4 left-64 z-50 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Skip to tickets
      </button>
    </div>
  );
}
