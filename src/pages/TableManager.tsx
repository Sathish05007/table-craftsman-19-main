/**
 * Main Table Manager page
 * Orchestrates all table components and dialogs
 */

import React, { useState } from 'react';
import { Container, Typography, Box } from '@mui/material';
import DataTable from '@/components/DataTable/DataTable';
import TableToolbar from '@/components/DataTable/TableToolbar';
import ManageColumnsDialog from '@/components/Dialogs/ManageColumnsDialog';

const TableManager: React.FC = () => {
  const [columnManagerOpen, setColumnManagerOpen] = useState(false);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Dynamic Data Table Manager
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage your data with sorting, filtering, and column customization
        </Typography>
      </Box>

      {/* Table Toolbar */}
      <TableToolbar onOpenColumnManager={() => setColumnManagerOpen(true)} />

      {/* Data Table */}
      <DataTable />

      {/* Manage Columns Dialog */}
      <ManageColumnsDialog
        open={columnManagerOpen}
        onClose={() => setColumnManagerOpen(false)}
      />
    </Container>
  );
};

export default TableManager;
