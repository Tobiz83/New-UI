import React from 'react';

export function Table({ columns = [], rows = [] }) {
  return (
    <table className="table">
      <thead><tr>{columns.map((c) => <th key={c.key}>{c.label}</th>)}</tr></thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>{columns.map((c) => <td key={c.key}>{c.render ? c.render(row) : row[c.key]}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );
}
