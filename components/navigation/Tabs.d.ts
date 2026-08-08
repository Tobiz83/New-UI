import React from 'react';
/** @startingPoint section="Navigation" subtitle="Section tabs, orange underline" viewport="700x60" */
export interface TabItem { id: string; label: string; }
export interface TabsProps {
  tabs: TabItem[];
  activeId?: string;
  onChange?: (id: string) => void;
}
export function Tabs(props: TabsProps): JSX.Element;
