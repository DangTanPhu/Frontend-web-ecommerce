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
import UserInfo from "./pages/user/userdashboard/profile"
import BrandPage from "./pages/admin/brand"
import AboutPage from "./pages/user/aboutpage";
import ProductPage from "./pages/admin/product/product"
import SupplierPage from "./pages/admin/supplier"
import CategoryPage from "./pages/admin/category"
import NewsLUPage from "./pages/user/news"
import ProductUserPage from "./pages/user/productpage"
import CartPage from "./pages/user/cart"
import CheckoutPage from "./pages/user/checkout"
import NewsCategoryPage from "./pages/admin/new.category"
import "./styles/global.css";
import "nprogress/nprogress.css";
import DetailProductPage from "./pages/user/detailproduct"
import UserDashboard from "./pages/user/userdashboard/userDashboard";
import SuccessPage from "./pages/user/success";

export const router = createBrowserRouter([
  // USER LAYOUT
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "news-list-users", element: <NewsLUPage /> },
      { path: "product-users", element: <ProductUserPage /> },
      { path: "cart", element: <CartPage /> },
      { path: "checkout", element: <CheckoutPage /> },
      { path: "success", element: <SuccessPage /> },
      { path: "detail-product", element: <DetailProductPage /> },
      {
        path: "",
        element: <UserDashboard />,  // UserDashboard
        children: [
          { path: "profile", element: <UserInfo /> },        // /profile → show Profile
          // { path: "orders", element: <Orders /> },
          // { path: "history", element: <History /> },
          // { path: "change-password", element: <ChangePassword /> },
          // { path: "wishlist", element: <Wishlist /> },
          // { path: "settings", element: <Settings /> },
        ]
      },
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
      { path: "products-list", element: <ProductPage /> },
      // thêm: users, products, categories...
      { path: "suppliers-list", element: <SupplierPage /> },
      { path: "categories", element: <CategoryPage /> },
      { path: "news-categories", element: <NewsCategoryPage /> },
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
