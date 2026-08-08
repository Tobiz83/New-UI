import React from 'react';

export function Tabs({ tabs = [], activeId, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 'var(--space-6)', borderBottom: '1px solid var(--border-subtle)' }}>
      {tabs.map((t) => {
        const active = t.id === activeId;
        return (
          <div key={t.id} onClick={() => onChange && onChange(t.id)} style={{
            padding: '10px 2px', cursor: 'pointer', font: active ? '600 14px var(--font-body)' : '500 14px var(--font-body)',
            color: active ? 'var(--text-primary)' : 'var(--text-muted)',
            borderBottom: active ? '2px solid var(--brand-accent)' : '2px solid transparent'
          }}>{t.label}</div>
        );
      })}
    </div>
  );
}
