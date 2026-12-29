import React from "react";

const TECH_LOGOS = [
  {
    name: "React",
    svg: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          stroke="currentColor"
          strokeWidth="1.5"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          stroke="currentColor"
          strokeWidth="1.5"
          transform="rotate(120 12 12)"
        />
      </svg>
    ),
  },
  {
    name: "JavaScript",
    svg: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <rect
          x="2"
          y="2"
          width="20"
          height="20"
          rx="4"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M9.5 10.5V15.5C9.5 16.5 8.8 17 7.8 17"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M16.5 11.2C16 10.4 14.3 10.2 13.5 11.1C12.8 11.9 13.3 12.9 14.6 13.3C15.9 13.7 16.8 14.5 16.3 15.8C15.8 17 13.9 17.2 12.9 16.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "HTML5",
    svg: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 3H20L18.5 19L12 21L5.5 19L4 3Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 8H15.5L15 11H9L9.4 14.5L12 15.3L14.6 14.5L14.9 12"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: "CSS3",
    svg: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <polygon
          points="12,2 21,7 21,17 12,22 3,17 3,7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    name: "Node.js",
    svg: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L20.5 7V17L12 22L3.5 17V7L12 2Z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M12 7V17M8.5 10L15.5 14"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: "Vercel",
    svg: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 3L22 20H2L12 3Z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    svg: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2C6.48 2 2 6.58 2 12.22C2 16.74 4.87 20.56 8.84 21.91C9.34 22 9.52 21.69 9.52 21.42C9.52 21.18 9.51 20.54 9.51 19.69C6.73 20.31 6.14 18.32 6.14 18.32C5.68 17.13 5.03 16.82 5.03 16.82C4.12 16.19 5.1 16.2 5.1 16.2C6.1 16.27 6.63 17.25 6.63 17.25C7.52 18.8 8.97 18.35 9.54 18.09C9.63 17.43 9.89 16.98 10.17 16.72C7.95 16.46 5.62 15.58 5.62 11.67C5.62 10.56 6.01 9.65 6.65 8.94C6.55 8.68 6.2 7.64 6.75 6.24C6.75 6.24 7.59 5.96 9.5 7.28C10.3 7.05 11.15 6.94 12 6.94C12.85 6.94 13.7 7.05 14.5 7.28C16.41 5.96 17.25 6.24 17.25 6.24C17.8 7.64 17.45 8.68 17.35 8.94C17.99 9.65 18.38 10.56 18.38 11.67C18.38 15.59 16.04 16.46 13.82 16.71C14.18 17.03 14.5 17.65 14.5 18.61C14.5 19.99 14.49 21.1 14.49 21.42C14.49 21.69 14.67 22.01 15.18 21.91C19.14 20.56 22 16.73 22 12.22C22 6.58 17.52 2 12 2Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

export default function LogoMarquee() {
  const repeated = [...TECH_LOGOS, ...TECH_LOGOS, ...TECH_LOGOS, ...TECH_LOGOS];

  return (
    <div className="logos-container" aria-label="Technology stack marquee">
      <div className="logos-track">
        {repeated.map((item, idx) => (
          <div className="logo-item" key={`${item.name}-${idx}`}>
            {item.svg}
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
