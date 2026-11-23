import React from 'react';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section className="section section-grid" id="experience">
      <div className="section-heading">
        <p className="eyebrow">Experience</p>
        <h2>Industry experience across full stack delivery, backend engineering, and distributed workflows.</h2>
      </div>
      <div className="timeline">
        {experienceData.map((item) => (
          <article className="timeline-card" key={`${item.company}-${item.role}`}>
            <div className="timeline-top">
              <div>
                <h3>{item.role}</h3>
                <p>{item.company}</p>
              </div>
              <span>{item.period}</span>
            </div>
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
