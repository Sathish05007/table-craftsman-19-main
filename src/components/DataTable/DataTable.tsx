/**
 * Main DataTable component
 * Displays the table with sorting, searching, and pagination
 */

import React, { useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Paper,
  IconButton,
  Tooltip,
} from '@mui/material';
import { Edit, Delete } from '@mui/icons-material';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setSort, setPage, setRowsPerPage, deleteRow } from '@/store/slices/tableSlice';
import { sortData, filterData, paginateData } from '@/utils/tableUtils';
import { SortDirection } from '@/types/table.types';
import EditRowDialog from '../Dialogs/EditRowDialog';
import DeleteConfirmDialog from '../Dialogs/DeleteConfirmDialog';

const DataTable: React.FC = () => {
  const dispatch = useAppDispatch();
  const { data, columns, sort, searchQuery, page, rowsPerPage } = useAppSelector(
    (state) => state.table
  );

  const [editingRow, setEditingRow] = React.useState<string | null>(null);
  const [deletingRow, setDeletingRow] = React.useState<string | null>(null);

  // Get visible columns only
  const visibleColumns = useMemo(
    () => columns.filter((col) => col.visible),
    [columns]
  );

  // Apply filtering, sorting, and pagination
  const processedData = useMemo(() => {
    let result = data;

    // 1. Filter by search query
    result = filterData(result, searchQuery);

    // 2. Sort data
    result = sortData(result, sort);

    return result;
  }, [data, searchQuery, sort]);

  // Paginate the processed data
  const paginatedData = useMemo(
    () => paginateData(processedData, page, rowsPerPage),
    [processedData, page, rowsPerPage]
  );

  /**
   * Handle column header click for sorting
   */
  const handleSort = (columnId: string) => {
    const column = columns.find((col) => col.id === columnId);
    if (!column?.sortable) return;

    let newDirection: SortDirection = 'asc';

    // Toggle sort direction: null -> asc -> desc -> null
    if (sort.column === columnId) {
      if (sort.direction === 'asc') {
        newDirection = 'desc';
      } else if (sort.direction === 'desc') {
        newDirection = null;
      }
    }

    dispatch(
      setSort({
        column: newDirection ? columnId : null,
        direction: newDirection,
      })
    );
  };

  /**
   * Handle page change
   */
  const handleChangePage = (_event: unknown, newPage: number) => {
    dispatch(setPage(newPage));
  };

  /**
   * Handle rows per page change
   */
  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setRowsPerPage(parseInt(event.target.value, 10)));
  };

  /**
   * Handle row deletion
   */
  const handleDelete = (id: string) => {
    dispatch(deleteRow(id));
    setDeletingRow(null);
  };

  return (
    <>
      <TableContainer component={Paper} sx={{ mb: 2 }}>
        <Table>
          <TableHead>
            <TableRow>
              {visibleColumns.map((column) => (
                <TableCell key={column.id}>
                  {column.sortable ? (
                    <TableSortLabel
                      active={sort.column === column.id}
                      direction={
                        sort.column === column.id && sort.direction
                          ? sort.direction
                          : 'asc'
                      }
                      onClick={() => handleSort(column.id)}
                    >
                      {column.label}
                    </TableSortLabel>
                  ) : (
                    column.label
                  )}
                </TableCell>
              ))}
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedData.map((row) => (
              <TableRow key={row.id} hover>
                {visibleColumns.map((column) => (
                  <TableCell key={column.id}>{row[column.id]}</TableCell>
                ))}
                <TableCell align="right">
                  <Tooltip title="Edit">
                    <IconButton
                      size="small"
                      onClick={() => setEditingRow(row.id)}
                      color="primary"
                    >
                      <Edit fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton
                      size="small"
                      onClick={() => setDeletingRow(row.id)}
                      color="error"
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
            {paginatedData.length === 0 && (
              <TableRow>
                <TableCell colSpan={visibleColumns.length + 1} align="center">
                  No data found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={processedData.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>

      {/* Edit Dialog */}
      {editingRow && (
        <EditRowDialog
          rowId={editingRow}
          open={!!editingRow}
          onClose={() => setEditingRow(null)}
        />
      )}

      {/* Delete Confirmation Dialog */}
      {deletingRow && (
        <DeleteConfirmDialog
          open={!!deletingRow}
          onClose={() => setDeletingRow(null)}
          onConfirm={() => handleDelete(deletingRow)}
        />
      )}
    </>
  );
};

export default DataTable;
