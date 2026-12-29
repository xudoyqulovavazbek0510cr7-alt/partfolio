import React from "react";
import { PROFILE } from "../data/portfolioData";

export default function Navbar() {
  return (
    <nav className="top-navbar" aria-label="Brand navigation">
      <div className="top-navbar-inner">
        <div className="top-navbar-spacer" />
        <a href="#top" className="top-navbar-brand">
          {PROFILE.brand}
        </a>
        <div className="top-navbar-spacer" />
      </div>
    </nav>
  );
}
