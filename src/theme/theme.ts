/**
 * Material-UI theme configuration
 * Supports light and dark modes
 */

import { createTheme, ThemeOptions } from '@mui/material/styles';
import { ThemeMode } from '@/types/table.types';

/**
 * Get theme based on mode
 */
export const getTheme = (mode: ThemeMode) => {
  const themeOptions: ThemeOptions = {
    palette: {
      mode,
      primary: {
        main: mode === 'light' ? '#1976d2' : '#90caf9',
      },
      secondary: {
        main: mode === 'light' ? '#dc004e' : '#f48fb1',
      },
    },
    typography: {
      fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      h4: {
        fontWeight: 600,
      },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            borderRadius: 8,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 12,
          },
        },
      },
    },
  };

  return createTheme(themeOptions);
};
