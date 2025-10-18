/**
 * Utility functions for CSV import/export
 * Handles parsing CSV files and generating CSV downloads
 */

import Papa from 'papaparse';
import { saveAs } from 'file-saver';
import { TableRow } from '@/types/table.types';

/**
 * Parse CSV file and return data as TableRow array
 * @param file - The CSV file to parse
 * @returns Promise resolving to array of TableRow objects
 */
export const parseCSV = (file: File): Promise<TableRow[]> => {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true, // Use first row as headers
      skipEmptyLines: true,
      complete: (results) => {
        try {
          // Transform parsed data to TableRow format
          const data: TableRow[] = results.data.map((row: any, index: number) => ({
            id: row.id || `imported-${Date.now()}-${index}`,
            name: row.name || '',
            email: row.email || '',
            age: parseInt(row.age) || 0,
            role: row.role || '',
            ...row, // Include any additional fields
          }));
          resolve(data);
        } catch (error) {
          reject(new Error('Invalid CSV format'));
        }
      },
      error: (error) => {
        reject(error);
      },
    });
  });
};

/**
 * Export table data to CSV file
 * @param data - Array of table rows to export
 * @param visibleColumns - Array of column IDs to include in export
 * @param filename - Name of the downloaded file
 */
export const exportToCSV = (
  data: TableRow[],
  visibleColumns: string[],
  filename: string = 'table-export.csv'
) => {
  // Filter data to only include visible columns
  const filteredData = data.map((row) => {
    const filteredRow: any = {};
    visibleColumns.forEach((colId) => {
      filteredRow[colId] = row[colId];
    });
    return filteredRow;
  });

  // Convert to CSV using PapaParse
  const csv = Papa.unparse(filteredData);

  // Create blob and trigger download
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  saveAs(blob, filename);
};
