import type { ReactNode } from "react";

type ResponsiveTableProps = {
  caption: string;
  headers: string[];
  rows: ReactNode[][];
  className?: string;
};

export function ResponsiveTable({
  caption,
  headers,
  rows,
  className = "",
}: ResponsiveTableProps) {
  return (
    <div className={`table-scroll ${className}`}>
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {headers.map((header) => (
              <th key={header} scope="col">{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={`${caption}-${rowIndex}`}>
              {row.map((cell, cellIndex) => (
                <td key={`${caption}-${rowIndex}-${cellIndex}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
