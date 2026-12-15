export default function DataTable({
  columns = [],
  data = [],
  emptyMessage = 'No records available.',
  onRowClick,
}) {
  if (data.length === 0) {
    return (
      <div className="p-8 text-center text-xs sm:text-sm text-[#7A4A22] bg-[#F7F7F7]/50 rounded-xl border border-dashed border-[#EAEAEA]">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto -mx-4 sm:mx-0">
      <table className="w-full min-w-[600px] text-left text-xs sm:text-sm border-collapse">
        <thead>
          <tr className="border-b border-[#EAEAEA] text-[11px] uppercase tracking-wider text-[#7A4A22] bg-[#F7F7F7]/80">
            {columns.map((col) => (
              <th key={col.key} className={`py-3 px-4 font-semibold ${col.headerClass || ''}`}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#EAEAEA]">
          {data.map((row, rIdx) => (
            <tr
              key={row.id || rIdx}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={`hover:bg-[#FDF3EA]/50 transition-colors ${
                onRowClick ? 'cursor-pointer' : ''
              }`}
            >
              {columns.map((col) => (
                <td key={col.key} className={`py-3 px-4 ${col.cellClass || ''}`}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
