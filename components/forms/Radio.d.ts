import React from 'react';
/** @startingPoint section="Forms" subtitle="Radio option" viewport="700x60" */
export interface RadioProps {
  label?: string;
  name?: string;
  checked?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}
export function Radio(props: RadioProps): JSX.Element;
