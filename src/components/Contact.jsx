import React from 'react';
import { contactData } from '../data/portfolioData';

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h2>Get in touch.</h2>
      </div>
      <div className="contact-layout">
        <div className="contact-card">
          <h3>{contactData.heading}</h3>
          <p>{contactData.subheading}</p>
          <div className="contact-list">
            {contactData.items.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('#') ? undefined : '_blank'}
                  rel="noreferrer"
                >
                  <span className="contact-icon">
                    <Icon />
                  </span>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </a>
              );
            })}
          </div>
        </div>

        <div className="contact-card emphasis-card">
          <h3>Quick Message</h3>
          <p>Email works best for hiring, freelance, or collaboration.</p>
          <a
            className="button button-secondary contact-button"
            href={`mailto:${contactData.email}`}
          >
            Send Email
          </a>
        </div>
      </div>
    </section>
  );
}
