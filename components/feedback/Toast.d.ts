import React from 'react';
/** @startingPoint section="Feedback" subtitle="Transient confirmation" viewport="700x80" */
export interface ToastProps {
  variant?: 'navy' | 'success' | 'danger';
  children?: React.ReactNode;
}
export function Toast(props: ToastProps): JSX.Element;
