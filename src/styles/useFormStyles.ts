import { useTheme } from '@mui/material';

export const useFormStyle = () => {
  const theme = useTheme();
  return {
    pageContainer: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
    },
    mainContainer: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      flexDirection: 'column',
      justifyContent: 'center',
      paddingBottom: '3rem',

      background: ' linear-gradient(135deg, #b388eb, #5b2c6f);',
      [theme.breakpoints.down('sm')]: {
        paddingInline: '1rem',
      },
    },
  };
};
