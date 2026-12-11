import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./landing_page/Navbar.jsx";
import Footer from "./landing_page/Footer.jsx";
import HomePage from "./landing_page/home/HomePage.jsx";
import Signup from "./landing_page/signup/signup.jsx";
import AboutPage from "./landing_page/about/AboutPage.jsx";
import ProductPage from "./landing_page/product/productPage.jsx";
import PricePage from "./landing_page/pricing/PriceingPage.jsx";
import SupportPage from "./landing_page/support/SupportPage.jsx";
import NOtFound from "./landing_page/NotFound.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/pricing" element={<PricePage />} />
        <Route path="/support" element={<SupportPage />} />
        <Route path="*" element={<NOtFound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
