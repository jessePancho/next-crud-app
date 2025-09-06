import { useTheme } from '@mui/material';

export const useContactStyle = () => {
  const theme = useTheme();

  return {
    contactContainer: {
      display: 'flex',
      flexDirection: 'column',
    },
    contactForm: {
      padding: '1rem',
      margin: '1rem auto 0rem',
      width: '100%',
      maxWidth: '500px',
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      borderRadius: '12px',
      backgroundColor: '#1D1C28',
      [theme.breakpoints.down('md')]: {
        width: '100%',
        flexDirection: 'column',
        alignItems: 'center',
      },
    },
    textFields: {
      marginBottom: '2px',
      '& .MuiInputLabel-root': {
        color: '#E3E6EB',
        fontWeight: 'bold',
        fontSize: '0.95rem',
        '&.Mui-focused': {
          color: '#7f5af0',
        },
      },
      '& .MuiOutlinedInput-root': {
        backgroundColor: '#2a2a40',
        '& input': {
          backgroundColor: '#2a2a40',
          color: '#ffffff',
        },
        '& fieldset': {
          borderColor: '#5e5c74',
        },
        '&:hover fieldset': {
          borderColor: '#9a79f9',
        },
        '&.Mui-focused fieldset': {
          borderColor: '#7f5af0',
        },
      },
    },
    submitBtn: {
      marginTop: '1rem',
      letterSpacing: '1px',
      width: '40%',
      backgroundColor: '#8E2334',
      color: '#fff',
      '&:hover': {
        backgroundColor: '#a43748',
      },
    },
    errorMsg: {
      color: theme.palette.text.secondary,
      background: '#fff0f0',
      padding: '10px',
    },
  };
};
