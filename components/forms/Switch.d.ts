import React from 'react';
/** @startingPoint section="Forms" subtitle="Toggle switch" viewport="700x60" */
export interface SwitchProps {
  label?: string;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export function Switch(props: SwitchProps): JSX.Element;
