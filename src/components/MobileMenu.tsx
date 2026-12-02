import React, { type CSSProperties } from "react";

export default function MobileMenu() {
  return (
    <div className="sheet" id="sh">
     <a href="#home">
      Home
     </a>
     <a data-s="services" href="#home">
      Services
     </a>
     <a data-s="work" href="#home">
      Work
     </a>
     <a href="#about">
      About
     </a>
     <a data-s="contact" href="#contact">
      Contact
     </a>
    </div>
  );
}
