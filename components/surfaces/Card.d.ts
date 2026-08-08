import React from 'react';
/** @startingPoint section="Surfaces" subtitle="Generic content surface" viewport="700x160" */
export interface CardProps {
  kicker?: string;
  title?: string;
  meta?: string;
  elevation?: 'sm' | 'md' | 'lg';
  children?: React.ReactNode;
}
export function Card(props: CardProps): JSX.Element;
