import "./App.scss";
import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./components/Home";
import About from "./components/About";

/* //mordern react uses function components instead of class components. */
function App() {
  /*   //returns jsx(javascript and xml) */
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/About" element={<About />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
