import { useMemo, useState } from 'react';

function normalizeComparable(val) {
  if (val === null || val === undefined) return '';
  if (typeof val === 'number') return Number.isFinite(val) ? val : 0;
  if (typeof val === 'boolean') return val ? 1 : 0;
  if (Array.isArray(val)) return val.length;
  return String(val).trim();
}

function compareValues(aVal, bVal, direction) {
  const a = normalizeComparable(aVal);
  const b = normalizeComparable(bVal);

  let cmp = 0;
  if (typeof a === 'number' && typeof b === 'number') {
    cmp = a - b;
  } else {
    cmp = String(a).localeCompare(String(b), undefined, {
      numeric: true,
      sensitivity: 'base',
    });
  }
  return direction === 'desc' ? -cmp : cmp;
}

/**
 * 3-state column sorting hook:
 * click 1 -> 'desc' (High -> Low), click 2 -> 'asc' (Low -> High), click 3 -> null (Original row order).
 */
export function useTableSort(items = [], accessors = {}) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  const requestSort = (key) => {
    if (!key) return;
    setSortConfig((prev) => {
      if (prev.key !== key) return { key, direction: 'desc' };
      if (prev.direction === 'desc') return { key, direction: 'asc' };
      return { key: null, direction: null };
    });
  };

  const sortedItems = useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) return items;
    const getter = accessors[sortConfig.key];
    return [...items].sort((a, b) => {
      const aVal = getter ? getter(a) : a?.[sortConfig.key];
      const bVal = getter ? getter(b) : b?.[sortConfig.key];
      return compareValues(aVal, bVal, sortConfig.direction);
    });
  }, [items, sortConfig, accessors]);

  return { sortedItems, sortConfig, requestSort };
}
