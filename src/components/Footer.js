import React from "react";
import { PROFILE } from "../data/portfolioData";

function BauhausShapes() {
  return (
    <div className="footer-shapes" aria-hidden="true">
      {/* 1. Purple diamond with cutout */}
      <svg viewBox="0 0 80 80">
        <polygon points="40,4 76,40 40,76 4,40" fill="#8B5CF6" />
        <circle cx="40" cy="40" r="14" fill="#000000" />
      </svg>

      {/* 2. 2x2 lime circles */}
      <svg viewBox="0 0 80 80">
        <circle cx="24" cy="24" r="16" fill="#A3E635" />
        <circle cx="56" cy="24" r="16" fill="#A3E635" />
        <circle cx="24" cy="56" r="16" fill="#A3E635" />
        <circle cx="56" cy="56" r="16" fill="#A3E635" />
      </svg>

      {/* 3. Slate quarter arc */}
      <svg viewBox="0 0 80 80">
        <path d="M10 70 A60 60 0 0 1 70 10 L70 70 Z" fill="#E2E8F0" />
      </svg>

      {/* 4. Purple circle */}
      <svg viewBox="0 0 80 80">
        <circle cx="40" cy="40" r="34" fill="#8B5CF6" />
      </svg>

      {/* 5. Slate chamfered block */}
      <svg viewBox="0 0 80 80">
        <polygon points="20,8 60,8 72,20 72,60 60,72 20,72 8,60 8,20" fill="#E2E8F0" />
      </svg>

      {/* 6. Amber lens */}
      <svg viewBox="0 0 80 80">
        <path d="M40 8 Q76 40 40 72 Q4 40 40 8 Z" fill="#F59E0B" />
      </svg>

      {/* 7. Slate upward arrow */}
      <svg viewBox="0 0 80 80">
        <polygon points="40,8 72,42 52,42 52,72 28,72 28,42 8,42" fill="#E2E8F0" />
      </svg>

      {/* 8. Thick pink ring */}
      <svg viewBox="0 0 80 80">
        <circle
          cx="40"
          cy="40"
          r="26"
          fill="none"
          stroke="#EC4899"
          strokeWidth="16"
        />
      </svg>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-outline-brand">
            XUDOYQULOV
            <br />
            DEV
          </div>

          <div className="footer-columns">
            <div>
              <h4 className="footer-col-title">SOCIAL</h4>
              <ul className="footer-col-list">
                {PROFILE.socials.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="footer-col-title">CONTACT</h4>
              <ul className="footer-col-list">
                <li>
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                </li>
                <li>
                  <a
                    href={PROFILE.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {PROFILE.telegramHandle}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <BauhausShapes />

        <p className="footer-copy">
          © 2026 XUDOYQULOV.DEV. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
