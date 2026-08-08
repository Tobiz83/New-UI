import React from 'react';
/** @startingPoint section="Overlays" subtitle="Modal over backdrop" viewport="700x280" */
export interface DialogProps {
  open: boolean;
  title: string;
  children?: React.ReactNode;
  actions?: React.ReactNode;
  onClose?: () => void;
}
export function Dialog(props: DialogProps): JSX.Element;
