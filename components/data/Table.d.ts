import React from 'react';
/** @startingPoint section="Data" subtitle="Themed data table" viewport="700x220" */
export interface TableColumn { key: string; label: string; render?: (row: any) => React.ReactNode; }
export interface TableProps {
  columns: TableColumn[];
  rows: Record<string, any>[];
}
export function Table(props: TableProps): JSX.Element;
