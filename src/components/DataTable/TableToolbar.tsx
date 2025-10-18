/**
 * Toolbar component for table operations
 * Contains search, import/export, and column management buttons
 */

import React, { useRef } from 'react';
import {
  Box,
  TextField,
  Button,
  IconButton,
  Tooltip,
  Stack,
} from '@mui/material';
import {
  Search,
  FileUpload,
  FileDownload,
  ViewColumn,
  Brightness4,
  Brightness7,
} from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setSearchQuery, setData } from '@/store/slices/tableSlice';
import { toggleTheme } from '@/store/slices/themeSlice';
import { parseCSV, exportToCSV } from '@/utils/csvUtils';
import { toast } from 'sonner';

interface TableToolbarProps {
  onOpenColumnManager: () => void;
}

const TableToolbar: React.FC<TableToolbarProps> = ({ onOpenColumnManager }) => {
  const dispatch = useAppDispatch();
  const { data, columns, searchQuery } = useAppSelector((state) => state.table);
  const { mode } = useAppSelector((state) => state.theme);
  const fileInputRef = useRef<HTMLInputElement>(null);

  /**
   * Handle search input change
   */
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearchQuery(event.target.value));
  };

  /**
   * Handle CSV file import
   */
  const handleImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const parsedData = await parseCSV(file);
      dispatch(setData(parsedData));
      toast.success(`Successfully imported ${parsedData.length} rows`);
    } catch (error) {
      toast.error('Failed to import CSV. Please check the file format.');
      console.error('CSV import error:', error);
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  /**
   * Handle CSV export
   */
  const handleExport = () => {
    const visibleColumns = columns.filter((col) => col.visible).map((col) => col.id);
    exportToCSV(data, visibleColumns, `table-export-${Date.now()}.csv`);
    toast.success('Table exported successfully');
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        alignItems={{ xs: 'stretch', sm: 'center' }}
        justifyContent="space-between"
      >
        {/* Search field */}
        <TextField
          placeholder="Search across all fields..."
          value={searchQuery}
          onChange={handleSearchChange}
          size="small"
          sx={{ minWidth: { sm: 300 } }}
          InputProps={{
            startAdornment: <Search sx={{ mr: 1, color: 'action.active' }} />,
          }}
        />

        {/* Action buttons */}
        <Stack direction="row" spacing={1}>
          {/* Import CSV */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            style={{ display: 'none' }}
            onChange={handleImport}
          />
          <Tooltip title="Import CSV">
            <Button
              variant="outlined"
              startIcon={<FileUpload />}
              onClick={() => fileInputRef.current?.click()}
            >
              Import
            </Button>
          </Tooltip>

          {/* Export CSV */}
          <Tooltip title="Export CSV">
            <Button
              variant="outlined"
              startIcon={<FileDownload />}
              onClick={handleExport}
            >
              Export
            </Button>
          </Tooltip>

          {/* Manage Columns */}
          <Tooltip title="Manage Columns">
            <Button
              variant="outlined"
              startIcon={<ViewColumn />}
              onClick={onOpenColumnManager}
            >
              Columns
            </Button>
          </Tooltip>

          {/* Theme Toggle */}
          <Tooltip title="Toggle theme">
            <IconButton onClick={() => dispatch(toggleTheme())} color="primary">
              {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>
    </Box>
  );
};

export default TableToolbar;
