import React from 'react';

export function Input({ label, hint, ...props }) {
  return (
    <div className="field">
      {label && <label>{label}</label>}
      <input className="input" {...props} />
      {hint && <span style={{ font: 'var(--text-body-sm)', color: 'var(--text-muted)' }}>{hint}</span>}
    </div>
  );
}
