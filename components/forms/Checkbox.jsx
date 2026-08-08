import React from 'react';

export function Checkbox({ label, ...props }) {
  return (
    <label className="checkbox">
      <input type="checkbox" style={{ accentColor: 'var(--brand-accent)', width: 16, height: 16 }} {...props} />
      {label}
    </label>
  );
}
