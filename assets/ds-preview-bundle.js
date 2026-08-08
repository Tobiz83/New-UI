(function(){
const h = React.createElement;
const CreatorOps = {};

CreatorOps.Button = function Button({ variant = 'primary', size = 'md', icon, children, ...props }) {
  const sizeClass = size === 'sm' ? ' btn-sm' : size === 'lg' ? ' btn-lg' : '';
  return h('button', { className: `btn btn-${variant}${sizeClass}`, ...props }, icon, children);
};

CreatorOps.IconButton = function IconButton({ icon, variant = 'ghost', ...props }) {
  return h('button', { className: `btn btn-icon btn-${variant}`, ...props }, icon);
};

CreatorOps.Input = function Input({ label, hint, ...props }) {
  return h('div', { className: 'field' },
    label && h('label', null, label),
    h('input', { className: 'input', ...props }),
    hint && h('span', { style: { font: 'var(--text-body-sm)', color: 'var(--text-muted)' } }, hint));
};

CreatorOps.Select = function Select({ label, options = [], ...props }) {
  return h('div', { className: 'field' },
    label && h('label', null, label),
    h('select', { className: 'select', ...props }, options.map((o) => h('option', { key: o.value, value: o.value }, o.label))));
};

CreatorOps.Checkbox = function Checkbox({ label, ...props }) {
  return h('label', { className: 'checkbox' },
    h('input', { type: 'checkbox', style: { accentColor: 'var(--brand-accent)', width: 16, height: 16 }, ...props }),
    label);
};

CreatorOps.Switch = function Switch({ label, checked, onChange }) {
  return h('label', { className: 'switch', style: { display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' } },
    h('input', { type: 'checkbox', checked, onChange }),
    h('span', { className: 'switch-track' }),
    label);
};

CreatorOps.Radio = function Radio({ label, name, ...props }) {
  return h('label', { className: 'radio' },
    h('input', { type: 'radio', name, style: { accentColor: 'var(--brand-accent)', width: 16, height: 16 }, ...props }),
    label);
};

CreatorOps.Tag = function Tag({ variant = 'neutral', children }) {
  return h('span', { className: `tag tag-${variant}` }, children);
};

CreatorOps.Badge = function Badge({ count = 0, max = 99 }) {
  if (!count) return null;
  return h('span', {
    style: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 18, height: 18, padding: '0 5px',
      borderRadius: 'var(--radius-full)', background: 'var(--brand-accent)', color: '#fff', font: '700 11px var(--font-body)' }
  }, count > max ? `${max}+` : count);
};

CreatorOps.Toast = function Toast({ variant = 'navy', children }) {
  const bg = { navy: 'var(--color-navy-800)', success: 'var(--color-success-700)', danger: 'var(--color-danger-700)' }[variant];
  return h('div', { style: { display: 'inline-flex', alignItems: 'center', gap: 'var(--space-3)', background: bg, color: '#fff',
    padding: '12px 18px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)', font: 'var(--text-body-sm)' } }, children);
};

CreatorOps.Card = function Card({ kicker, title, meta, elevation = 'sm', children }) {
  return h('div', { className: `card card-elev-${elevation}` },
    kicker && h('div', { className: 'card-kicker' }, kicker),
    title && h('div', { className: 'card-title' }, title),
    children,
    meta && h('div', { className: 'card-meta', style: { marginTop: 'var(--space-2)' } }, meta));
};

CreatorOps.StatCard = function StatCard({ label, value, delta, deltaDirection = 'up' }) {
  const color = deltaDirection === 'up' ? 'var(--color-success-700)' : 'var(--color-danger-700)';
  return h('div', { className: 'card' },
    h('div', { className: 'card-kicker' }, label),
    h('div', { style: { font: 'var(--text-display)', fontSize: '2rem', marginTop: 'var(--space-1)', color: 'var(--text-primary)' } }, value),
    delta && h('div', { style: { font: '600 12px var(--font-body)', color, marginTop: 'var(--space-2)' } }, delta));
};

CreatorOps.Table = function Table({ columns = [], rows = [] }) {
  return h('table', { className: 'table' },
    h('thead', null, h('tr', null, columns.map((c) => h('th', { key: c.key }, c.label)))),
    h('tbody', null, rows.map((row, i) => h('tr', { key: i }, columns.map((c) => h('td', { key: c.key }, c.render ? c.render(row) : row[c.key]))))));
};

CreatorOps.Dialog = function Dialog({ open, title, children, actions, onClose }) {
  if (!open) return null;
  return h('div', { className: 'dialog-backdrop', onClick: onClose },
    h('div', { className: 'dialog', onClick: (e) => e.stopPropagation() },
      h('div', { className: 'dialog-title' }, title),
      h('div', { className: 'dialog-body' }, children),
      actions && h('div', { className: 'dialog-actions' }, actions)));
};

CreatorOps.Sidebar = function Sidebar({ items = [], activeId, onSelect, workspace = 'CreatorOps' }) {
  return h('div', { style: { width: 220, height: '100%', background: 'var(--color-navy-900)', color: 'var(--text-inverse)',
      display: 'flex', flexDirection: 'column', padding: 'var(--space-4)', gap: 'var(--space-1)', boxSizing: 'border-box' } },
    h('div', { style: { font: '700 15px var(--font-display)', color: '#fff', padding: 'var(--space-2) var(--space-3)', marginBottom: 'var(--space-4)' } }, workspace),
    items.map((it) => {
      const active = it.id === activeId;
      return h('div', { key: it.id, onClick: () => onSelect && onSelect(it.id), style: {
        display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: '10px var(--space-3)',
        borderRadius: 'var(--radius-md)', cursor: 'pointer', font: '500 14px var(--font-body)',
        background: active ? 'var(--color-navy-700)' : 'transparent',
        color: active ? 'var(--color-orange-400)' : 'var(--color-navy-100)'
      } }, it.icon, it.label);
    }));
};

CreatorOps.Topbar = function Topbar({ title, actions }) {
  return h('div', { style: { height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 var(--space-6)', borderBottom: '1px solid var(--border-subtle)', background: 'var(--surface-card)' } },
    h('div', { style: { font: 'var(--text-h2)' } }, title),
    h('div', { style: { display: 'flex', gap: 'var(--space-3)', alignItems: 'center' } }, actions));
};

CreatorOps.Tabs = function Tabs({ tabs = [], activeId, onChange }) {
  return h('div', { style: { display: 'flex', gap: 'var(--space-6)', borderBottom: '1px solid var(--border-subtle)' } },
    tabs.map((t) => {
      const active = t.id === activeId;
      return h('div', { key: t.id, onClick: () => onChange && onChange(t.id), style: {
        padding: '10px 2px', cursor: 'pointer', font: active ? '600 14px var(--font-body)' : '500 14px var(--font-body)',
        color: active ? 'var(--text-primary)' : 'var(--text-muted)',
        borderBottom: active ? '2px solid var(--brand-accent)' : '2px solid transparent'
      } }, t.label);
    }));
};

window.CreatorOps = CreatorOps;
})();
