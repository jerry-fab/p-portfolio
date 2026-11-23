import React from 'react';
import { heroData } from '../data/portfolioData';

export default function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-copy">
        <p className="eyebrow">{heroData.eyebrow}</p>
        <h1>{heroData.headline}</h1>
        <p className="hero-text">{heroData.bio}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View Projects
          </a>
          <a
            className="button button-secondary"
            href={heroData.resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>
        </div>
        <div className="social-row">
          {heroData.socials.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                {social.label}
              </a>
            );
          })}
        </div>
      </div>

      <div className="hero-visual">
        <div className="portrait-card">
          <div className="portrait-spotlight" />
          <div className="portrait-panel">
            <div className="portrait-meta">
              <span>Currently focused on</span>
              <strong>{heroData.focus}</strong>
            </div>
            <div className="portrait-figure">
              <div className="portrait-frame">
                <img
                  className="portrait-image"
                  src={heroData.portraitImage}
                  alt="Jerry Felix portrait"
                />
              </div>
            </div>
            <p>{heroData.portraitCaption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
