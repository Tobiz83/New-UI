import React from 'react';
/**
 * Labeled native select.
 * @startingPoint section="Forms" subtitle="Labeled dropdown" viewport="700x110"
 */
export interface SelectOption { value: string; label: string; }
export interface SelectProps {
  label?: string;
  options: SelectOption[];
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}
export function Select(props: SelectProps): JSX.Element;
