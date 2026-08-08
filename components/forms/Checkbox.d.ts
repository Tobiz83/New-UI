import React from 'react';
/** @startingPoint section="Forms" subtitle="Checkbox" viewport="700x60" */
export interface CheckboxProps {
  label?: string;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export function Checkbox(props: CheckboxProps): JSX.Element;
