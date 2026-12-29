import React from "react";
import floralPaintingImg from "../assets/showcase/floral-painting.jpg";
import floatingSpheresImg from "../assets/showcase/floating-spheres.jpg";
import mathChalkboardImg from "../assets/showcase/math-chalkboard.jpg";
import minimalArchImg from "../assets/showcase/minimal-arch.jpg";
import blueWavesImg from "../assets/showcase/blue-waves.jpg";
import glassPrismImg from "../assets/showcase/glass-prism.jpg";
import inkExplosionImg from "../assets/showcase/ink-explosion.jpg";
import goldObsidianImg from "../assets/showcase/gold-obsidian.jpg";
import marbleSwirlImg from "../assets/showcase/marble-swirl.jpg";

/* Row 1: 5 completely different subjects & shapes — ZERO overlap with Row 2 */
const ROW_1_ITEMS = [
  { id: "r1-floral", src: floralPaintingImg, alt: "Dutch Golden Age floral oil painting" },
  { id: "r1-spheres", src: floatingSpheresImg, alt: "3D floating ceramic and chrome spheres" },
  { id: "r1-math", src: mathChalkboardImg, alt: "White chalk geometry and golden ratio diagrams" },
  { id: "r1-arch", src: minimalArchImg, alt: "Surreal terracotta and cobalt minimalist architecture" },
  { id: "r1-blue", src: blueWavesImg, alt: "3D blue ribbon waves" },
];

/* Row 2: 4 completely different subjects & shapes — ZERO overlap with Row 1 */
const ROW_2_ITEMS = [
  { id: "r2-prism", src: glassPrismImg, alt: "3D iridescent crystal glass torus knot" },
  { id: "r2-ink", src: inkExplosionImg, alt: "Cyan and orange ink explosion macro art" },
  { id: "r2-gold", src: goldObsidianImg, alt: "Sculpted molten liquid gold on obsidian" },
  { id: "r2-marble", src: marbleSwirlImg, alt: "Vivid acrylic fluid marble pour" },
];

function TrackRow({ items, direction }) {
  const wheelItems = [...items, ...items, ...items, ...items];
  return (
    <div className={`carousel-track ${direction}`}>
      {wheelItems.map((item, idx) => (
        <div className="showcase-art-card" key={`${item.id}-${idx}`}>
          <img
            src={item.src}
            alt={item.alt}
            className="showcase-art-img"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
}

export default function ShowcaseCarousel() {
  return (
    <section className="carousel-container" aria-label="3D abstract art showcase">
      <TrackRow items={ROW_1_ITEMS} direction="left" />
      <TrackRow items={ROW_2_ITEMS} direction="right" />
    </section>
  );
}
