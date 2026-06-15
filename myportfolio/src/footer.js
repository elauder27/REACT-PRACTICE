import React from "react";

function Footer() {
  const date = new Date();
  const year = date.getFullYear();
  return (
    <div>
      <p>copyright &copy; {year} Esther Adegbenro</p>
    </div>
  );
}

export default Footer;
