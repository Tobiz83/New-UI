import React from 'react';

export function Topbar({ title, actions }) {
  return (
    <div style={{
      height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 var(--space-6)', borderBottom: '1px solid var(--border-subtle)', background: 'var(--surface-card)'
    }}>
      <div style={{ font: 'var(--text-h2)' }}>{title}</div>
      <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>{actions}</div>
    </div>
  );
}
