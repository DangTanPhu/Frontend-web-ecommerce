// src/App.jsx
import React from "react";
import { Outlet, useLocation } from "react-router-dom";

import Header from "./components/layout/header";
import Footer from "./components/layout/footer";

const App = () => {

  return (
    <>
     <Header />

      <Outlet />

       <Footer />
    </>
  );
};

export default App;
