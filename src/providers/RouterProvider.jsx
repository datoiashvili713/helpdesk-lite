import { createBrowserRouter, RouterProvider as ReactRouterProvider } from "react-router-dom";
import routes from "../routes/index.jsx";

const router = createBrowserRouter(routes);

export default function RouterProvider() {
  return <ReactRouterProvider router={router} />;
}
