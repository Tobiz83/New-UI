import React from 'react';

export function Sidebar({ items = [], activeId, onSelect, workspace = 'CreatorOps' }) {
  return (
    <div style={{
      width: 220, height: '100%', background: 'var(--color-navy-900)', color: 'var(--text-inverse)',
      display: 'flex', flexDirection: 'column', padding: 'var(--space-4)', gap: 'var(--space-1)', boxSizing: 'border-box'
    }}>
      <div style={{ font: '700 15px var(--font-display)', color: '#fff', padding: 'var(--space-2) var(--space-3)', marginBottom: 'var(--space-4)' }}>{workspace}</div>
      {items.map((it) => {
        const active = it.id === activeId;
        return (
          <div key={it.id} onClick={() => onSelect && onSelect(it.id)} style={{
            display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: '10px var(--space-3)',
            borderRadius: 'var(--radius-md)', cursor: 'pointer', font: '500 14px var(--font-body)',
            background: active ? 'var(--color-navy-700)' : 'transparent',
            color: active ? 'var(--color-orange-400)' : 'var(--color-navy-100)'
          }}>
            {it.icon}{it.label}
          </div>
        );
      })}
    </div>
  );
}
