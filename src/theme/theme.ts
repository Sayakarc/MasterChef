// theme/theme.ts
import { PaletteMode, ThemeOptions } from '@mui/material';
import { teal, grey, lightGreen } from '@mui/material/colors';

export const getDesignTokens = (mode: PaletteMode): ThemeOptions => ({
  palette: {
    mode,
    primary: {
      // Light mode stays Indigo, Dark mode becomes a crisp Mint/Teal
      main: mode === 'light' ? '#3f51b5' : '#4db6ac', 
      contrastText: '#fff',
    },
    secondary: {
      main: '#ff7f50', // Keeping your Coral accent for nice contrast against green
    },
    background: {
      // Light Mode: Soft Grey
      // Dark Mode: Deep Midnight Green
      default: mode === 'light' ? '#f4f6f8' : '#061a14', 
      // Dark Mode Paper: Slightly lighter "Forest" green to create depth
      paper: mode === 'light' ? '#ffffff' : '#0b261e', 
    },
    text: {
      primary: mode === 'light' ? grey[900] : '#e0f2f1', // Off-white with a hint of mint
      secondary: mode === 'light' ? grey[700] : '#b2dfdb', // Muted teal-grey
    },
    divider: mode === 'light' ? 'rgba(0, 0, 0, 0.12)' : 'rgba(77, 182, 172, 0.12)',
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none', // Removes the default MUI overlay on dark mode papers
        },
      },
    },
  },
});