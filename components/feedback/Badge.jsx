import React from 'react';

export function Badge({ count = 0, max = 99 }) {
  if (!count) return null;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      minWidth: 18, height: 18, padding: '0 5px', borderRadius: 'var(--radius-full)',
      background: 'var(--brand-accent)', color: '#fff',
      font: '700 11px var(--font-body)'
    }}>{count > max ? `${max}+` : count}</span>
  );
}
