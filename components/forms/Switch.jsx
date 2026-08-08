import React from 'react';

export function Switch({ label, checked, onChange }) {
  return (
    <label className="switch" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="switch-track"></span>
      {label}
    </label>
  );
}
