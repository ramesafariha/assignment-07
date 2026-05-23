import { createBrowserRouter } from "react-router-dom";
import Layout from "../pages/layout"; 
import Homepage from "../pages/homepage";
import FriendDetails from "../pages/friendDetails";
import Timeline from "../pages/timeline"; 
import Stats from "../pages/stats";
import ErrorPage from "../pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, 
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/", 
        element: <Homepage />,
      },
      {
        path: "friend/:id",
        element: <FriendDetails />,
      },
      {
        path: "timeline", 
        element: <Timeline />,
      },
      { path: "stats", element: <Stats /> }
    ]
  }
]);

export default router;