import React from 'react';

/**
 * Primary action button family — outlined-free, filled navy/orange per variant.
 * @startingPoint section="Buttons" subtitle="Primary, accent, secondary, ghost, danger" viewport="700x140"
 */
export interface ButtonProps {
  variant?: 'primary' | 'accent' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  disabled?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
}
export function Button(props: ButtonProps): JSX.Element;
