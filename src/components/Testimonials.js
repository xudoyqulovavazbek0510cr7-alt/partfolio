import React, { useEffect, useRef, useState } from "react";
import { TESTIMONIALS_ROW_1, TESTIMONIALS_ROW_2 } from "../data/portfolioData";
import heartImg from "../assets/stickers/heart-cutout.png";

function HeartSticker({ inView }) {
  return (
    <div
      className={`sticker-heart-slot${inView ? " is-visible" : ""}`}
      aria-hidden="true"
    >
      <img src={heartImg} alt="" className="sticker-heart-img" />
    </div>
  );
}

function TestimonialCard({ item }) {
  return (
    <article className="testimonial-card">
      {item.avatar ? (
        <img
          src={item.avatar}
          alt={item.name}
          className="testimonial-avatar-img"
        />
      ) : (
        <div
          className="testimonial-avatar"
          style={{ background: item.color }}
          aria-hidden="true"
        >
          {item.initials}
        </div>
      )}
      <div>
        <p className="testimonial-quote">&ldquo;{item.quote}&rdquo;</p>
        <div className="testimonial-name">{item.name}</div>
        <div className="testimonial-company">{item.company}</div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const sectionRef = useRef(null);
  const [offset, setOffset] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0].isIntersecting),
      { threshold: 0.18 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const node = sectionRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const clamped = Math.max(0, Math.min(1, progress));
      setOffset((clamped - 0.5) * 140);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="customers" className="testimonials-outer">
      <section className="testimonials-section" ref={sectionRef}>
        <div className="testimonials-header">
          <HeartSticker inView={inView} />
          <h2 className="testimonials-heading">WHAT CLIENTS ARE SAYING</h2>
        </div>

        <div className="testimonials-rows">
          <div
            className="testimonials-row row-1"
            style={{ transform: `translateX(${-offset}px)` }}
          >
            {TESTIMONIALS_ROW_1.map((item) => (
              <TestimonialCard item={item} key={item.name} />
            ))}
          </div>

          <div
            className="testimonials-row row-2"
            style={{ transform: `translateX(${offset}px)` }}
          >
            {TESTIMONIALS_ROW_2.map((item) => (
              <TestimonialCard item={item} key={item.name} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
