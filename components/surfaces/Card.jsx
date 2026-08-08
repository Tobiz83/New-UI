import React from 'react';

export function Card({ kicker, title, meta, elevation = 'sm', children }) {
  return (
    <div className={`card card-elev-${elevation}`}>
      {kicker && <div className="card-kicker">{kicker}</div>}
      {title && <div className="card-title">{title}</div>}
      {children}
      {meta && <div className="card-meta" style={{ marginTop: 'var(--space-2)' }}>{meta}</div>}
    </div>
  );
}
