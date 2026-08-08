import React from 'react';

export function StatCard({ label, value, delta, deltaDirection = 'up' }) {
  const color = deltaDirection === 'up' ? 'var(--color-success-700)' : 'var(--color-danger-700)';
  return (
    <div className="card">
      <div className="card-kicker">{label}</div>
      <div style={{ font: 'var(--text-display)', fontSize: '2rem', marginTop: 'var(--space-1)', color: 'var(--text-primary)' }}>{value}</div>
      {delta && <div style={{ font: '600 12px var(--font-body)', color, marginTop: 'var(--space-2)' }}>{delta}</div>}
    </div>
  );
}
