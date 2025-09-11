import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTickets } from "../hooks/useTickets.js";
import { useTicketsStore } from "../store/tickets.js";
import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "../api/tickets.js";
import TicketsTable from "../components/ui/TicketsTable.jsx";
import TicketFilters from "../components/ui/TicketFilters.jsx";
import CreateTicketModal from "../components/forms/CreateTicketModal.jsx";
import { QUERY_KEYS } from "../lib/query-keys.js";

export default function TicketsPage() {
  const navigate = useNavigate();
  const [showCreateModal, setShowCreateModal] = useState(false);

  const { selectedTicketId, setSelectedTicketId, filters, setFilters } =
    useTicketsStore();

  const {
    tickets,
    isLoading,
    isFetching,
    createTicket,
    isCreating,
    isGenerating,
    setMassive,
    massive,
  } = useTickets(filters);

  const handleSort = (field) => {
    setFilters({
      sortField: field,
      sortDir:
        filters.sortField === field && filters.sortDir === "asc"
          ? "desc"
          : "asc",
    });
  };

  const { data: users = [] } = useQuery({
    queryKey: QUERY_KEYS.USERS,
    queryFn: fetchUsers,
    staleTime: 60000,
  });

  const handleTicketSelect = (ticketId) => {
    setSelectedTicketId(ticketId);
  };

  const handleTicketDoubleClick = (ticketId) => {
    navigate(`/ticket/${ticketId}`);
  };

  const handleCreateTicket = (ticketData) => {
    createTicket(ticketData);
    setShowCreateModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Helpdesk</h1>
                <p className="text-sm text-gray-600">
                  Manage your support tickets
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-700">
                  100 tickets
                </span>
                <button
                  onClick={() => setMassive(!massive)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    massive ? "bg-purple-600" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      massive ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
                <span className="text-sm font-medium text-gray-700">
                  50k tickets
                </span>
              </div>

              <button
                onClick={() => setShowCreateModal(true)}
                className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                New Ticket
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="px-8 py-6 space-y-6">
        <div
          id="ticket-filters"
          className="bg-white rounded-lg border border-gray-200 p-6"
        >
          <TicketFilters
            filters={filters}
            onFiltersChange={setFilters}
            users={users}
          />
        </div>

        <div
          id="tickets-table"
          className="bg-white rounded-lg border border-gray-200 overflow-hidden"
        >
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Tickets{" "}
                  {massive && (
                    <span className="text-purple-600">(50k Mode)</span>
                  )}
                </h2>
                <p className="text-sm text-gray-600">
                  {tickets.length.toLocaleString()} tickets
                </p>
              </div>
              {(isFetching || isGenerating) && (
                <div className="flex items-center gap-2 text-sm text-blue-600">
                  <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  {isGenerating
                    ? "Generating 50k tickets (1000 at a time)..."
                    : "Syncing..."}
                </div>
              )}
            </div>
          </div>

          <TicketsTable
            tickets={tickets}
            isLoading={isLoading}
            selectedTicketId={selectedTicketId}
            onTicketSelect={handleTicketSelect}
            onTicketDoubleClick={handleTicketDoubleClick}
            onSort={handleSort}
            sortField={filters.sortField}
            sortDirection={filters.sortDir}
          />
        </div>
      </div>

      {showCreateModal && (
        <CreateTicketModal
          users={users}
          onSubmit={handleCreateTicket}
          isSubmitting={isCreating}
          onClose={() => setShowCreateModal(false)}
        />
      )}
    </div>
  );
}
