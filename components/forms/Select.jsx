import React from 'react';

export function Select({ label, options = [], ...props }) {
  return (
    <div className="field">
      {label && <label>{label}</label>}
      <select className="select" {...props}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}
