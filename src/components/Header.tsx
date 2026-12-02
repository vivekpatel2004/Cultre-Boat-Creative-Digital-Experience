import React, { type CSSProperties } from "react";

export default function Header() {
  return (
    <header id="hd">
     <div className="wrap in">
      <div className="l">
       <nav className="nv">
        <a data-nav="home" href="#home">
         Home
        </a>
        <a data-s="services" href="#home">
         Services
        </a>
        <a data-s="work" href="#home">
         Work
        </a>
        <a data-nav="about" href="#about">
         About
        </a>
       </nav>
       <button aria-expanded="false" aria-label="Menu" className="bgr" id="bg">
        <i>
        </i>
        <i>
        </i>
       </button>
      </div>
      <a aria-label="Cultre Boat home" className="logo" href="#home">
       <i>
       </i>
       Cultre Boat
      </a>
      <div className="ac">
       <button aria-label="Toggle light or dark theme" className="tg" id="tg">
        ◐
       </button>
       <a className="btn s o" data-s="contact" href="#contact">
        Contact
       </a>
      </div>
     </div>
    </header>
  );
}
