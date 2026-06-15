import "./App.css";
import React from "react";
import Footer from "./footer.js";
import Header from "./header.js";

/* //mordern react uses function components instead of class components. */
function App() {
  /*   //returns jsx(javascript and xml) */
  return (
    <div className="App">
      <Header />
      <Footer />

      {/* /*jsx renders data as text. //it dosent render objects snd booleans. it
        renders null and undefined as empty string. */}
    </div>
  );
}

export default App;
