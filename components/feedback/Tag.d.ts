import React from 'react';
/** @startingPoint section="Feedback" subtitle="Status pill" viewport="700x70" */
export interface TagProps {
  variant?: 'accent' | 'navy' | 'success' | 'danger' | 'neutral';
  children?: React.ReactNode;
}
export function Tag(props: TagProps): JSX.Element;
