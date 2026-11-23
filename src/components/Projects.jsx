import React from 'react';
import { projectsData } from '../data/portfolioData';

export default function Projects() {
  return (
    <section className="section section-grid" id="projects">
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h2>Selected work across enterprise engineering, web applications, and AI agents.</h2>
      </div>
      <div className="project-grid">
        {projectsData.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-image-wrap">
              <img
                className="project-image"
                src={project.image}
                alt={project.title}
              />
            </div>
            <div className="project-top">
              <span>{project.label}</span>
              <h3>{project.title}</h3>
            </div>
            <p>{project.description}</p>
            <div className="tag-row">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            {project.link ? (
              <a href={project.link} target="_blank" rel="noreferrer">
                Open Live Project
              </a>
            ) : (
              <span className="project-note">Details limited to public-safe scope.</span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
