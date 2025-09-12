import { lazy, Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { ROUTES } from '../constants/routes.js';
import MainLayout from '../components/layout/MainLayout.jsx';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';

// Lazy load pages
const TicketsPage = lazy(() => import('../pages/TicketsPage.jsx'));
const TicketDetailPage = lazy(() => import('../pages/TicketDetailPage.jsx'));
const NotFoundPage = lazy(() => import('../components/feedback/NotFoundPage.jsx'));

const routes = [
  {
    path: ROUTES.HOME,
    element: (
      <MainLayout>
        <Suspense fallback={<LoadingSpinner />}>
          <Outlet />
        </Suspense>
      </MainLayout>
    ),
    children: [
      {
        index: true,
        element: <TicketsPage />,
      },
      {
        path: ROUTES.TICKETS,
        element: <TicketsPage />,
      },
      {
        path: ROUTES.TICKET_DETAILS,
        element: <TicketDetailPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
];

export default routes;
