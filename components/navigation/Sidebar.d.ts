import React from 'react';
/** @startingPoint section="Navigation" subtitle="App shell nav rail" viewport="700x360" */
export interface SidebarItem { id: string; label: string; icon?: React.ReactNode; }
export interface SidebarProps {
  items: SidebarItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  workspace?: string;
}
export function Sidebar(props: SidebarProps): JSX.Element;
