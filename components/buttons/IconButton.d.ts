import React from 'react';
/**
 * A square icon-only button for toolbar/chrome actions.
 * @startingPoint section="Buttons" subtitle="Icon-only, for toolbars and chrome" viewport="700x100"
 */
export interface IconButtonProps {
  icon: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  'aria-label': string;
  onClick?: () => void;
}
export function IconButton(props: IconButtonProps): JSX.Element;
