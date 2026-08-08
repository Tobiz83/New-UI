import React from 'react';

export function IconButton({ icon, variant = 'ghost', ...props }) {
  return (
    <button className={`btn btn-icon btn-${variant}`} aria-label={props['aria-label']} {...props}>
      {icon}
    </button>
  );
}
