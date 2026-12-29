import React from "react";
import { SERVICES } from "../data/portfolioData";

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="services-inner">
        <h2 className="services-heading">SERVICES</h2>

        <div className="services-list">
          {SERVICES.map((service) => (
            <article className="service-row" key={service.index}>
              <div className="service-index">{service.index}</div>
              <div className="service-content">
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
