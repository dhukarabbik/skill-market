import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark', // Enable dark mode
    primary: {
      main: '#00d4ff', // Electric cyan
    },
    secondary: {
      main: '#8b5cf6', // Purple
    },
    background: {
      default: '#0a0a0f', // Deep navy/black base
      paper: 'rgba(255,255,255,0.12)', // Glass elements: White with 12% opacity
    },
    text: {
      primary: '#ffffff', // Pure white text
      secondary: 'rgba(255,255,255,0.9)', // 90% opacity for secondary text
    },
  },
  typography: {
    fontFamily: 'Inter, Poppins, sans-serif', // Prioritize Inter or Poppins
    h1: {
      fontWeight: 700,
      fontSize: '3.5rem',
      letterSpacing: '-0.02em',
      textShadow: '0 0 20px rgba(255,255,255,0.5)', // Glow effect
    },
    h4: {
      fontWeight: 700,
      fontSize: '2.5rem',
      letterSpacing: '-0.01em',
      textShadow: '0 0 15px rgba(255,255,255,0.4)', // Glow effect
    },
    h5: {
      fontWeight: 600,
      fontSize: '2rem',
      letterSpacing: '0em',
      textShadow: '0 0 10px rgba(255,255,255,0.3)', // Glow effect
    },
    h6: {
      fontWeight: 600,
      fontSize: '1.25rem', // Slightly smaller for logo, but still prominent
      letterSpacing: '0.01em',
    },
    body1: {
      fontWeight: 300,
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontWeight: 300,
      fontSize: '0.875rem',
      lineHeight: 1.5,
    },
    button: {
      fontWeight: 500,
      letterSpacing: '0.05em',
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(255,255,255,0.1)', // Glass effect (10% opacity)
          backdropFilter: 'blur(25px)', // Frosted glass
          border: '1px solid rgba(255,255,255,0.15)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)', // Soft shadow
          borderRadius: '16px',
          margin: '10px',
          width: 'calc(100% - 20px)',
          position: 'fixed', // Floating effect
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1000, // Ensure it's on top
          transition: 'all 0.3s ease-in-out', // Smooth transitions for smart behavior
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          justifyContent: 'space-between',
          padding: '0 16px', // Consistent padding
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          background: 'rgba(255,255,255,0.1)', // Glass button
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.2)',
          color: '#ffffff',
          borderRadius: '8px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          '&:hover': {
            background: 'rgba(0,212,255,0.2)', // Electric blue glow on hover
            boxShadow: '0 0 15px rgba(0,212,255,0.6)', // Stronger glow
            transform: 'scale(1.05) translateY(-2px)', // Subtle lift
            borderColor: '#00d4ff',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(255,255,255,0.08)', // Glass panel
          backdropFilter: 'blur(20px)', // Frosted glass
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)', // Soft shadow
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'scale(1.02) translateY(-5px)', // Lift and slight scale
            boxShadow: '0 12px 48px 0 rgba(0, 0, 0, 0.45)', // Deeper shadow
            borderColor: '#00d4ff', // Electric blue border glow
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          background: 'rgba(255,255,255,0.08)', // Glass panel
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: '16px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)', // Soft shadow
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiInputBase-root': {
            background: 'rgba(255,255,255,0.05)', // Lighter glass for input
            backdropFilter: 'blur(5px)',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#ffffff',
          },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'transparent !important', // Hide default border
          },
          '& .MuiInputLabel-root': {
            color: 'rgba(255,255,255,0.7)', // Label color
          },
          '& .MuiInputBase-input': {
            color: '#ffffff', // Input text color
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        select: {
          background: 'rgba(255,255,255,0.05)', // Lighter glass for select
          backdropFilter: 'blur(5px)',
          borderRadius: '8px',
          border: '1px solid rgba(255,255,255,0.1)',
          color: '#ffffff',
          '&:focus': {
            borderRadius: '8px',
            borderColor: '#00d4ff', // Electric blue focus
          },
        },
        icon: {
          color: '#ffffff', // Dropdown arrow color
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: 'rgba(255,255,255,0.7)', // Label color
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          background: '#0a0a0f', // Dark background for menu items
          color: '#ffffff',
          '&:hover': {
            background: 'rgba(0,212,255,0.1)', // Subtle hover for menu items
          },
        },
      },
    },
    MuiList: {
      styleOverrides: {
        root: {
          background: 'rgba(255,255,255,0.05)', // Glass background for dropdowns
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '8px',
        },
      },
    },
  },
});

export default theme;