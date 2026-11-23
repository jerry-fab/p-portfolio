import React from 'react';
import { statsData } from '../data/portfolioData';

export default function About() {
  return (
    <section className="section strip" id="about">
      <div className="section-heading compact-heading">
        <p className="eyebrow">About</p>
        <h2>Full Stack Developer with hands-on enterprise delivery, distributed systems, and AI-backed automation.</h2>
      </div>
      <div className="stats-grid">
        {statsData.map((stat) => (
          <article className="stat-card" key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
