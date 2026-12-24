import { useMemo } from 'react';
import { useTableSort } from '../../hooks/useTableSort';
import { useTablePagination } from '../../hooks/useTablePagination';
import SortableTh from './SortableTh';
import TablePagination from './TablePagination';

export default function DataTable({
  columns = [],
  data = [],
  emptyMessage = 'No records available.',
  onRowClick,
  initialPageSize = 10,
}) {
  const accessors = useMemo(() => {
    const map = {};
    columns.forEach((col) => {
      if (col.sortValue) map[col.key] = col.sortValue;
    });
    return map;
  }, [columns]);

  const { sortedItems, sortConfig, requestSort } = useTableSort(data, accessors);
  const pagination = useTablePagination(sortedItems, initialPageSize);

  if (data.length === 0) {
    return (
      <div className="p-8 text-center text-xs sm:text-sm text-[#7A4A22] bg-[#F7F7F7]/50 rounded-xl border border-dashed border-[#EAEAEA]">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#EAEAEA] bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="border-b border-[#EAEAEA] text-[11px] uppercase tracking-wider text-[#7A4A22] bg-[#F7F7F7]/80">
              {columns.map((col) =>
                col.sortable === false ? (
                  <th key={col.key} className={`py-3 px-4 font-semibold ${col.headerClass || ''}`}>
                    {col.label}
                  </th>
                ) : (
                  <SortableTh
                    key={col.key}
                    label={col.label}
                    sortKey={col.key}
                    sortConfig={sortConfig}
                    onSort={requestSort}
                    className={`px-4 ${col.headerClass || ''}`}
                  />
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EAEAEA]">
            {pagination.paginatedItems.map((row, rIdx) => (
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

      <TablePagination
        currentPage={pagination.currentPage}
        totalPages={pagination.totalPages}
        pageSize={pagination.pageSize}
        totalItems={pagination.totalItems}
        startItem={pagination.startItem}
        endItem={pagination.endItem}
        onPageChange={pagination.setPage}
        onPageSizeChange={pagination.setPageSize}
        pageSizeOptions={[5, 10, 20, 50]}
      />
    </div>
  );
}
