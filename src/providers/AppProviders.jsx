import QueryProvider from "./QueryProvider.jsx";
import RouterProvider from "./RouterProvider.jsx";
import ToastProvider from "../components/feedback/ToastProvider.jsx";
import ErrorBoundary from "../components/feedback/ErrorBoundary.jsx";
import SkipLinks from "../components/layout/SkipLinks.jsx";

export default function AppProviders() {
  return (
    <ErrorBoundary>
      <QueryProvider>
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
            <RouterProvider />
          </main>
        </div>
      </QueryProvider>
    </ErrorBoundary>
  );
}
