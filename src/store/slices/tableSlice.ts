/**
 * Redux Toolkit slice for managing table state
 * Handles data, columns, sorting, pagination, and filtering
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TableRow, TableColumn, SortState } from '@/types/table.types';

// Initial default data for the table
const initialData: TableRow[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', age: 28, role: 'Developer' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', age: 34, role: 'Designer' },
  { id: '3', name: 'Bob Johnson', email: 'bob@example.com', age: 45, role: 'Manager' },
  { id: '4', name: 'Alice Williams', email: 'alice@example.com', age: 29, role: 'Developer' },
  { id: '5', name: 'Charlie Brown', email: 'charlie@example.com', age: 38, role: 'Analyst' },
  { id: '6', name: 'Diana Prince', email: 'diana@example.com', age: 31, role: 'Designer' },
  { id: '7', name: 'Ethan Hunt', email: 'ethan@example.com', age: 42, role: 'Manager' },
  { id: '8', name: 'Fiona Green', email: 'fiona@example.com', age: 26, role: 'Developer' },
  { id: '9', name: 'George Miller', email: 'george@example.com', age: 52, role: 'Director' },
  { id: '10', name: 'Hannah Lee', email: 'hannah@example.com', age: 30, role: 'Analyst' },
];

// Default columns configuration
const defaultColumns: TableColumn[] = [
  { id: 'name', label: 'Name', visible: true, sortable: true },
  { id: 'email', label: 'Email', visible: true, sortable: true },
  { id: 'age', label: 'Age', visible: true, sortable: true },
  { id: 'role', label: 'Role', visible: true, sortable: true },
];

interface TableState {
  data: TableRow[];
  columns: TableColumn[];
  sort: SortState;
  searchQuery: string;
  page: number;
  rowsPerPage: number;
}

const initialState: TableState = {
  data: initialData,
  columns: defaultColumns,
  sort: { column: null, direction: null },
  searchQuery: '',
  page: 0,
  rowsPerPage: 10,
};

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    // Set all table data (used for CSV import)
    setData: (state, action: PayloadAction<TableRow[]>) => {
      state.data = action.payload;
      state.page = 0; // Reset to first page when data changes
    },

    // Add a single row to the table
    addRow: (state, action: PayloadAction<TableRow>) => {
      state.data.push(action.payload);
    },

    // Update an existing row
    updateRow: (state, action: PayloadAction<TableRow>) => {
      const index = state.data.findIndex(row => row.id === action.payload.id);
      if (index !== -1) {
        state.data[index] = action.payload;
      }
    },

    // Delete a row by ID
    deleteRow: (state, action: PayloadAction<string>) => {
      state.data = state.data.filter(row => row.id !== action.payload);
    },

    // Toggle column visibility
    toggleColumn: (state, action: PayloadAction<string>) => {
      const column = state.columns.find(col => col.id === action.payload);
      if (column) {
        column.visible = !column.visible;
      }
    },

    // Add a new column to the table
    addColumn: (state, action: PayloadAction<TableColumn>) => {
      state.columns.push(action.payload);
    },

    // Update column configuration
    updateColumns: (state, action: PayloadAction<TableColumn[]>) => {
      state.columns = action.payload;
    },

    // Set sort configuration
    setSort: (state, action: PayloadAction<SortState>) => {
      state.sort = action.payload;
    },

    // Set search query for global filtering
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.page = 0; // Reset to first page when search changes
    },

    // Set current page number
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },

    // Set number of rows per page
    setRowsPerPage: (state, action: PayloadAction<number>) => {
      state.rowsPerPage = action.payload;
      state.page = 0; // Reset to first page when rows per page changes
    },
  },
});

export const {
  setData,
  addRow,
  updateRow,
  deleteRow,
  toggleColumn,
  addColumn,
  updateColumns,
  setSort,
  setSearchQuery,
  setPage,
  setRowsPerPage,
} = tableSlice.actions;

export default tableSlice.reducer;
