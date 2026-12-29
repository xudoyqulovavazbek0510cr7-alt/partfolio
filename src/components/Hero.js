import React, { useState } from "react";
import avatarImg from "../assets/avatar-cutout.png";
import { PROFILE } from "../data/portfolioData";

export default function Hero() {
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    shiftX: 0,
    shiftY: 0,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 28,
      rotateY: x * 32,
      shiftX: x * 16,
      shiftY: y * 12,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, shiftX: 0, shiftY: 0 });
  };

  return (
    <section
      id="top"
      className="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="hero-subnav" aria-label="Section navigation">
        <a href="#about">ABOUT</a>
        <a href="#customers">CUSTOMERS</a>
        <a href="#projects">PROJECTS</a>
        <a href="#contact">CONTACT</a>
      </div>

      <div className="hero-center">
        <h1 className="hero-title">
          HI, I&apos;M
          <br />
          {PROFILE.firstName}
        </h1>

        <div className="hero-bottom-row">
          <div className="hero-tagline-wrap">
            <p className="hero-tagline">{PROFILE.tagline}</p>
          </div>

          <div className="hero-avatar-wrap">
            <div className="hero-avatar-glow" aria-hidden="true" />
            <div
              className="hero-avatar-stage"
              style={{
                transform: `perspective(850px) translate3d(${tilt.shiftX}px, ${tilt.shiftY}px, 0px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              }}
            >
              <img
                src={avatarImg}
                alt={`${PROFILE.fullName} 3D avatar`}
                className="hero-avatar-img"
              />
            </div>
          </div>

          <div className="hero-cta-wrap">
            <a href="#contact" className="gradient-pill-btn">
              <span className="gradient-pill-inner">CONTACT ME</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
