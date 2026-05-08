import React from 'react';

export default function Section({ title, concept, children }) {
  return (
    <section className="section-card">
      <div className="section-header">
        <h2>{title}</h2>
        <p>{concept}</p>
      </div>
      <div className="section-body">{children}</div>
    </section>
  );
}
