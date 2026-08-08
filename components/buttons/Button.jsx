import React from 'react';

export function Button({ variant = 'primary', size = 'md', icon, children, ...props }) {
  const sizeClass = size === 'sm' ? ' btn-sm' : size === 'lg' ? ' btn-lg' : '';
  return (
    <button className={`btn btn-${variant}${sizeClass}`} {...props}>
      {icon}
      {children}
    </button>
  );
}
