import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";
import HomePage from "./pages/HomePage.tsx";
import BarChartPage from "./pages/BarChartPage.tsx";
import PieChartPage from "./pages/PieChartPage.tsx";
import LineChartPage from "./pages/LineChartPage.tsx";
import AreaChartPage from "./pages/AreaChartPage.tsx";
import RadarChartPage from "./pages/RadarChartPage.tsx";

const router = createBrowserRouter([
     {
          path: "/",
          element: <App />,
          children: [
               {
                    index: true,
                    element: <HomePage />,
               },
               {
                    path: "bar-chart",
                    element: <BarChartPage />,
               },
               {
                    path: "pie-chart",
                    element: <PieChartPage />,
               },
               {
                    path: "line-chart",
                    element: <LineChartPage />,
               },
               {
                    path: "area-chart",
                    element: <AreaChartPage />,
               },
               {
                    path: "radar-chart",
                    element: <RadarChartPage />,
               },
          ],
     },
]);

createRoot(document.getElementById("root")!).render(
     <StrictMode>
          <RouterProvider router={router} />
     </StrictMode>
);
