import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import TicketsPage from "./pages/TicketsPage.jsx";
import TicketDetailPage from "./pages/TicketDetailPage.jsx";
import ToastProvider from "./components/feedback/ToastProvider.jsx";
import ErrorBoundary from "./components/feedback/ErrorBoundary.jsx";
import SkipLinks from "./components/layout/SkipLinks.jsx";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        if (error.status === 404) return false;
        return failureCount < 3;
      },
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
    },
    mutations: {
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Router
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <div className="app">
            <SkipLinks />
            <ToastProvider />
            <main
              id="main-content"
              className="app-main"
              role="main"
              aria-label="Helpdesk application"
              tabIndex={-1}
            >
              <Routes>
                <Route path="/" element={<TicketsPage />} />
                <Route path="/ticket/:id" element={<TicketDetailPage />} />
              </Routes>
            </main>
          </div>
        </Router>
        {process.env.NODE_ENV === "development" && (
          <ReactQueryDevtools initialIsOpen={false} />
        )}
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
