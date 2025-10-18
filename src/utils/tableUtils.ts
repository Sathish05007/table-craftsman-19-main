/**
 * Utility functions for table operations
 * Includes sorting, filtering, and pagination logic
 */

import { TableRow, SortState } from '@/types/table.types';

/**
 * Sort table data based on column and direction
 * @param data - Array of table rows
 * @param sort - Sort configuration
 * @returns Sorted array of table rows
 */
export const sortData = (data: TableRow[], sort: SortState): TableRow[] => {
  if (!sort.column || !sort.direction) {
    return data;
  }

  return [...data].sort((a, b) => {
    const aVal = a[sort.column!];
    const bVal = b[sort.column!];

    // Handle different data types
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sort.direction === 'asc' ? aVal - bVal : bVal - aVal;
    }

    // String comparison
    const aStr = String(aVal).toLowerCase();
    const bStr = String(bVal).toLowerCase();

    if (sort.direction === 'asc') {
      return aStr.localeCompare(bStr);
    } else {
      return bStr.localeCompare(aStr);
    }
  });
};

/**
 * Filter table data based on search query
 * Searches across all fields in each row
 * @param data - Array of table rows
 * @param query - Search query string
 * @returns Filtered array of table rows
 */
export const filterData = (data: TableRow[], query: string): TableRow[] => {
  if (!query.trim()) {
    return data;
  }

  const lowerQuery = query.toLowerCase();

  return data.filter((row) => {
    // Search across all fields in the row
    return Object.values(row).some((value) =>
      String(value).toLowerCase().includes(lowerQuery)
    );
  });
};

/**
 * Paginate data array
 * @param data - Array of table rows
 * @param page - Current page number (0-indexed)
 * @param rowsPerPage - Number of rows per page
 * @returns Paginated array of table rows
 */
export const paginateData = (
  data: TableRow[],
  page: number,
  rowsPerPage: number
): TableRow[] => {
  const startIndex = page * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  return data.slice(startIndex, endIndex);
};
