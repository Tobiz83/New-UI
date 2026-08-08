import React from 'react';
/**
 * Labeled text input.
 * @startingPoint section="Forms" subtitle="Labeled input with optional hint" viewport="700x110"
 */
export interface InputProps {
  label?: string;
  hint?: string;
  placeholder?: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}
export function Input(props: InputProps): JSX.Element;
