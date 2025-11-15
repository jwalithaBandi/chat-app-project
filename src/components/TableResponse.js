import React from 'react';

export default function TableResponse({ table }) {
  if (!table) return null;
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm border-collapse">
        <thead>
          <tr>
            {table.columns.map(c => (
              <th key={c} className="px-3 py-2 text-left border-b dark:border-gray-700">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((r, idx) => (
            <tr key={idx} className={idx % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800' : ''}>
              {r.map((cell, i) => (
                <td key={i} className="px-3 py-2 border-b dark:border-gray-700">{String(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}