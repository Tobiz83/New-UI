import React from 'react';
/** @startingPoint section="Surfaces" subtitle="A single metric tile" viewport="700x140" */
export interface StatCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaDirection?: 'up' | 'down';
}
export function StatCard(props: StatCardProps): JSX.Element;
