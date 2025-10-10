import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import CSS from "./index.css";
import About from "./components/About";
import Banner from "./components/Banner";
import Contact from "./components/Contact";
import Product from "./components/Product";
import Services from "./components/Services";

const OlaoluwaAbiodun = ReactDOM.createRoot(document.getElementById("OlaoluwaAbiodun"));

OlaoluwaAbiodun.render(
  <React.StrictMode>
    <Banner />
    <About />
    <Services />
    <Product />
    <Contact />
  </React.StrictMode>
);