import React from "react";

function Header() {
  const names = ["Henry", "Esther", "Aliyah", "Mary"];

  const randomIndex = Math.floor(Math.random() * names.length);
  const randomName = names[randomIndex];
  return (
    <div className="App">
      <header className="App-header">
        <p>Hi {randomName}! Welcome back.</p>
      </header>
    </div>
  );
}

export default Header;
