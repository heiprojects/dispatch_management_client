// theme.js
import { createTheme } from '@mui/material/styles';

const muiTheme = createTheme({
    palette: {
        primary: {
            main: '#2096c4', // Primary color
        },
        secondary: {
            main: '#0d6efd', // Darker blue
        },
        background: {
            default: '#ffffff', // White background
            paper: '#e3f2fd', // Light blue background for paper components
        },
        text: {
            primary: '#000000', // Default black text
            secondary: '#ffffff', // White text for primary buttons
        },
        error: {
            main: '#e53935', // Red for error messages
        },
        success: {
            main: '#43a047', // Green for success messages
        },
        divider: '#f1f1f1', // Light gray for dividers and borders
    },
    typography: {
        fontFamily: 'Roboto, Arial, sans-serif',
        h1: {
            fontSize: '2.5rem',
            fontWeight: 700,
            color: '#0d6efd',
        },
        h2: {
            fontSize: '2rem',
            fontWeight: 700,
            color: '#0d6efd',
        },
        h3: {
            fontSize: '1.75rem',
            fontWeight: 700,
            color: '#2096c4',
        },
        h4: {
            fontSize: '1.5rem',
            fontWeight: 700,
            color: '#2096c4',
        },
        h5: {
            fontSize: '1.25rem',
            fontWeight: 700,
            color: '#2096c4',
        },
        h6: {
            fontSize: '1rem',
            fontWeight: 700,
            color: '#2096c4',
        },
        body1: {
            fontSize: '1rem',
            color: '#000000',
        },
        body2: {
            fontSize: '0.875rem',
            color: '#000000',
        },
    },
    spacing: 8, // Default spacing unit
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: 'none', // Remove uppercase transformation
                },
                containedPrimary: {
                    color: '#ffffff', // White text on primary buttons
                },
            },
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    marginBottom: '16px', // Add margin to all text fields
                },
            },
        },
    },
});

export default muiTheme;