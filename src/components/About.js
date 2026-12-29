import React, { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/portfolioData";
import splashRingImg from "../assets/stickers/splash-ring.jpg";
import flowerImg from "../assets/stickers/flower.jpg";
import heartImg from "../assets/stickers/heart.jpg";
import cubeImg from "../assets/stickers/cube.jpg";

export default function About() {
  const sectionRef = useRef(null);
  const [typedLength, setTypedLength] = useState(0);
  const [started, setStarted] = useState(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0].isIntersecting;
        setInView(visible);
        if (visible) {
          setStarted(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    if (typedLength >= PROFILE.bio.length) return;

    const timer = setTimeout(() => {
      setTypedLength((prev) => prev + 2);
    }, 18);

    return () => clearTimeout(timer);
  }, [started, typedLength]);

  const visibleBio = PROFILE.bio.slice(0, typedLength);

  return (
    <section
      id="about"
      className={`about-section${inView ? " is-visible" : ""}`}
      ref={sectionRef}
    >
      <div className="about-sticker-slot about-sticker-tl">
        <img
          src={splashRingImg}
          alt=""
          aria-hidden="true"
          className="about-sticker-img float-a"
        />
      </div>
      <div className="about-sticker-slot about-sticker-tr">
        <img
          src={flowerImg}
          alt=""
          aria-hidden="true"
          className="about-sticker-img float-b"
        />
      </div>
      <div className="about-sticker-slot about-sticker-bl">
        <img
          src={heartImg}
          alt=""
          aria-hidden="true"
          className="about-sticker-img float-b"
        />
      </div>
      <div className="about-sticker-slot about-sticker-br">
        <img
          src={cubeImg}
          alt=""
          aria-hidden="true"
          className="about-sticker-img float-a"
        />
      </div>

      <div className="about-inner">
        <h2 className="about-heading">ABOUT ME</h2>

        <div className="terminal-card" role="region" aria-label="Bio terminal">
          <div className="terminal-dots" aria-hidden="true">
            <span className="terminal-dot red" />
            <span className="terminal-dot yellow" />
            <span className="terminal-dot green" />
          </div>

          <div className="terminal-body">
            <span className="terminal-prompt">
              xudoyqulov-dev<span className="sep">:</span>
              <span className="path">~</span>$
            </span>
            <span>{visibleBio}</span>
            <span className="terminal-cursor" aria-hidden="true" />
          </div>
        </div>

        <a href="#contact" className="gradient-pill-btn">
          <span className="gradient-pill-inner">CONTACT ME</span>
        </a>
      </div>
    </section>
  );
}
