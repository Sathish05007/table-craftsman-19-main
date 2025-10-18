/**
 * Dialog for editing a table row
 * Provides inline editing with validation
 */

import React, { useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Stack,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { updateRow } from '@/store/slices/tableSlice';
import { TableRow } from '@/types/table.types';
import { toast } from 'sonner';

interface EditRowDialogProps {
  rowId: string;
  open: boolean;
  onClose: () => void;
}

const EditRowDialog: React.FC<EditRowDialogProps> = ({ rowId, open, onClose }) => {
  const dispatch = useAppDispatch();
  const { data, columns } = useAppSelector((state) => state.table);
  const row = data.find((r) => r.id === rowId);

  const { control, handleSubmit, reset } = useForm<TableRow>({
    defaultValues: row || {},
  });

  // Reset form when row changes
  useEffect(() => {
    if (row) {
      reset(row);
    }
  }, [row, reset]);

  /**
   * Handle form submission
   */
  const onSubmit = (formData: TableRow) => {
    // Validate age is a number
    if (formData.age && isNaN(Number(formData.age))) {
      toast.error('Age must be a valid number');
      return;
    }

    dispatch(updateRow({ ...formData, id: rowId }));
    toast.success('Row updated successfully');
    onClose();
  };

  if (!row) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogTitle>Edit Row</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {columns
              .filter((col) => col.id !== 'id')
              .map((column) => (
                <Controller
                  key={column.id}
                  name={column.id as any}
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label={column.label}
                      fullWidth
                      type={column.id === 'age' ? 'number' : 'text'}
                    />
                  )}
                />
              ))}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            Save
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default EditRowDialog;
