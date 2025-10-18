/**
 * Dialog for managing table columns
 * Allows showing/hiding columns and adding new custom columns
 */

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControlLabel,
  Checkbox,
  TextField,
  Box,
  Typography,
  Divider,
  List,
  ListItem,
} from '@mui/material';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { toggleColumn, addColumn } from '@/store/slices/tableSlice';
import { TableColumn } from '@/types/table.types';
import { toast } from 'sonner';

interface ManageColumnsDialogProps {
  open: boolean;
  onClose: () => void;
}

const ManageColumnsDialog: React.FC<ManageColumnsDialogProps> = ({
  open,
  onClose,
}) => {
  const dispatch = useAppDispatch();
  const { columns } = useAppSelector((state) => state.table);
  const [newColumnLabel, setNewColumnLabel] = useState('');

  /**
   * Handle adding a new column
   */
  const handleAddColumn = () => {
    if (!newColumnLabel.trim()) {
      toast.error('Column name cannot be empty');
      return;
    }

    // Generate column ID from label (lowercase, replace spaces with underscores)
    const columnId = newColumnLabel.toLowerCase().replace(/\s+/g, '_');

    // Check if column already exists
    if (columns.some((col) => col.id === columnId)) {
      toast.error('Column already exists');
      return;
    }

    const newColumn: TableColumn = {
      id: columnId,
      label: newColumnLabel,
      visible: true,
      sortable: true,
    };

    dispatch(addColumn(newColumn));
    setNewColumnLabel('');
    toast.success(`Column "${newColumnLabel}" added successfully`);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Manage Columns</DialogTitle>
      <DialogContent>
        {/* Show/Hide Columns */}
        <Typography variant="subtitle2" gutterBottom>
          Show/Hide Columns
        </Typography>
        <List dense>
          {columns.map((column) => (
            <ListItem key={column.id} disablePadding>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={column.visible}
                    onChange={() => dispatch(toggleColumn(column.id))}
                  />
                }
                label={column.label}
              />
            </ListItem>
          ))}
        </List>

        <Divider sx={{ my: 2 }} />

        {/* Add New Column */}
        <Typography variant="subtitle2" gutterBottom>
          Add New Column
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
          <TextField
            size="small"
            fullWidth
            placeholder="e.g., Department, Location"
            value={newColumnLabel}
            onChange={(e) => setNewColumnLabel(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleAddColumn();
              }
            }}
          />
          <Button variant="contained" onClick={handleAddColumn}>
            Add
          </Button>
        </Box>
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
          New columns will be added to all rows with empty values
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ManageColumnsDialog;
