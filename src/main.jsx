// src/main.jsx
import * as React from "react";
import * as ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import App from "./App";
import LoginPage from "./pages/auth/login";
import RegisterPage from "./pages/auth/register";
import HomePage from "./pages/user/home";
import DashboardPage from "./pages/admin/dashboard";
import ErrorPage from "./pages/error";
import UserPage from "./pages/admin/user"
import AppAdmin from "./AppAdmin";
import NewsPage from "./pages/admin/news"
import { AuthWrapper } from "./components/context/auth.context";

import BrandPage from "./pages/admin/brand"
import AboutPage from "./pages/user/aboutpage";
import "./styles/global.css";
import "nprogress/nprogress.css";

export const router = createBrowserRouter([
  // USER LAYOUT
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> }
    ],
  },

  // ADMIN LAYOUT
  {
    path: "/admin",
    errorElement: <ErrorPage />,
    element: (
      <AppAdmin />
      // <PrivateRoute requiredRole="ADMIN">
      //    <AppAdmin />
      //  </PrivateRoute>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      { path: "dashboard", element: <DashboardPage /> },
      { path: "users", element: <UserPage /> },
      { path: "brands", element: <BrandPage /> },
      { path: "news-list", element: <NewsPage /> },

      // thêm: users, products, categories...
      // { path: "users", element: <UserPage /> },
      // { path: "products", element: <ProductPage /> },
    ],

  },

  // AUTH pages (không nằm trong layout)
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthWrapper>
      <RouterProvider router={router} />
    </AuthWrapper>
  </React.StrictMode>
);
