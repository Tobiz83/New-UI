import React from 'react';

export function Toast({ variant = 'navy', children }) {
  const bg = { navy: 'var(--color-navy-800)', success: 'var(--color-success-700)', danger: 'var(--color-danger-700)' }[variant];
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 'var(--space-3)',
      background: bg, color: '#fff', padding: '12px 18px', borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-lg)', font: 'var(--text-body-sm)'
    }}>{children}</div>
  );
}
