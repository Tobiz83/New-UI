import React from 'react';

export function Radio({ label, name, ...props }) {
  return (
    <label className="radio">
      <input type="radio" name={name} style={{ accentColor: 'var(--brand-accent)', width: 16, height: 16 }} {...props} />
      {label}
    </label>
  );
}
