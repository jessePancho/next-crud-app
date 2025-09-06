import { createTheme } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#3b8855',
    },
    background: {
      default: '#f7f6f9',
    },
    text: {
      primary: '#7b774e',
      secondary: '#f21e08',
    },
  },
  typography: {
    fontFamily: `'Inter', sans-serif`,
    h1: {
      textAlign: 'center',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          border: 'none',
          backgroundColor: '#3b8855d6',
          '&:hover': {
            backgroundColor: '#3b8855',
          },
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        'input:-webkit-autofill': {
          WebkitBoxShadow: '0 0 0 1000px #2a2a40 inset',
          WebkitTextFillColor: '#ffffff',
          caretColor: '#ffffff',
          borderRadius: '4px',
        },
        'input:-webkit-autofill:hover': {
          WebkitBoxShadow: '0 0 0 1000px #2a2a40 inset',
          WebkitTextFillColor: '#ffffff',
        },
        'input:-webkit-autofill:focus': {
          WebkitBoxShadow: '0 0 0 1000px #2a2a40 inset',
          WebkitTextFillColor: '#ffffff',
        },
      },
    },
  },
});

export default theme;
