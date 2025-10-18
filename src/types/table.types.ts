/**
 * Type definitions for the Dynamic Data Table Manager
 * These types ensure type safety across the application
 */

// Represents a single row of data in the table
export interface TableRow {
  id: string;
  name: string;
  email: string;
  age: number;
  role: string;
  [key: string]: string | number; // Allow dynamic fields
}

// Defines a column in the table
export interface TableColumn {
  id: string;
  label: string;
  visible: boolean;
  sortable: boolean;
}

// Sort direction for table columns
export type SortDirection = 'asc' | 'desc' | null;

// Sort state for the table
export interface SortState {
  column: string | null;
  direction: SortDirection;
}

// Theme mode for the application
export type ThemeMode = 'light' | 'dark';
