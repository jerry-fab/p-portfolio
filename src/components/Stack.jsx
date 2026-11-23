import React from 'react';
import { stackData } from '../data/portfolioData';

export default function Stack() {
  return (
    <section className="section section-grid" id="stack">
      <div className="section-heading">
        <p className="eyebrow">Stack</p>
        <h2>Technologies, frameworks, and tools I use to build production systems.</h2>
      </div>
      <div className="stack-showcase">
        {stackData.map((group) => {
          const HeadIcon = group.icon;
          return (
            <article className="stack-card" key={group.title}>
              <div className="stack-card-head">
                <span className="stack-head-icon">
                  <HeadIcon />
                </span>
                <h3>{group.title}</h3>
              </div>
              <div className="stack-item-grid">
                {group.items.map((item) => {
                  const ItemIcon = item.icon;
                  return (
                    <div className="stack-item" key={item.label}>
                      <span className="stack-item-icon">
                        <ItemIcon />
                      </span>
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
