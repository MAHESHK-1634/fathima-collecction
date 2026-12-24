import { useEffect, useMemo, useState } from 'react';

/**
 * Reusable client-side pagination hook for admin tables and grids.
 * Supports changing page size cleanly and stays safe even across 700+ rows.
 */
export function useTablePagination(items = [], initialPageSize = 10) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(page, totalPages);

  useEffect(() => {
    setPage(1);
  }, [totalItems, pageSize]);

  const startIndex = totalItems === 0 ? 0 : (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);

  const paginatedItems = useMemo(
    () => items.slice(startIndex, endIndex),
    [items, startIndex, endIndex]
  );

  const changePageSize = (nextSize) => {
    const parsed = Math.max(1, Number(nextSize) || 10);
    setPageSize(parsed);
    setPage(1);
  };

  return {
    paginatedItems,
    currentPage,
    totalPages,
    pageSize,
    totalItems,
    startItem: totalItems === 0 ? 0 : startIndex + 1,
    endItem: endIndex,
    setPage: (next) => setPage(Math.min(Math.max(1, next), totalPages)),
    setPageSize: changePageSize,
  };
}
