import React from "react";
import { PROJECTS } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-inner">
        <h2 className="projects-heading">PROJECTS</h2>

        <div className="projects-stack">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.index}
              className="project-card"
              style={{ top: `${90 + idx * 42}px` }}
            >
              <div className="project-card-top">
                <div className="project-meta-left">
                  <div className="project-num">{project.index}</div>
                  <div>
                    <div className="project-eyebrow">{project.eyebrow}</div>
                    <h3 className="project-title">{project.title}</h3>
                  </div>
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-live-btn"
                >
                  LIVE PROJECT
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="project-bento">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-tile bento-image-tile"
                  style={{ background: project.theme.main }}
                >
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      className="bento-preview-img"
                    />
                  )}
                  <div className="bento-image-overlay">
                    <div className="bento-main-badge">
                      {project.tags.map((tag) => (
                        <span className="bento-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.description && (
                      <p className="bento-image-desc">{project.description}</p>
                    )}
                  </div>
                </a>

                <div className="project-bento-right">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bento-tile bento-mini-img-tile"
                    aria-label={`${project.title} — extra view 1`}
                  >
                    {project.imageTop && (
                      <img
                        src={project.imageTop}
                        alt={`${project.title} preview 2`}
                        className="bento-preview-img"
                      />
                    )}
                  </a>

                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bento-tile bento-mini-img-tile"
                    aria-label={`${project.title} — extra view 2`}
                  >
                    {project.imageBottom && (
                      <img
                        src={project.imageBottom}
                        alt={`${project.title} preview 3`}
                        className="bento-preview-img"
                        style={{
                          objectPosition: project.bottomPos || "center center",
                        }}
                      />
                    )}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
