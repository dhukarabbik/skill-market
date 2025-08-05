import React, { useState, useEffect } from 'react';
import { Link, useNavigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, useTheme, useMediaQuery, IconButton, Menu, MenuItem, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Login from './Login';
import Register from './Register';
import Dashboard from './Dashboard';
import ProjectForm from './ProjectForm';
import ProfileForm from './ProfileForm';
import ProjectDetails from './ProjectDetails';
import Matchmaking from './Matchmaking';
import GlassBackground from './GlassBackground';

const MainLayout: React.FC = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [hidden, setHidden] = useState(false);
  const [shrunk, setShrunk] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation(); // Get current location

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
    handleClose();
  };

  const isAuthenticated = !!localStorage.getItem('token');

  const controlNavbar = () => {
    if (typeof window !== 'undefined') {
      if (window.scrollY > lastScrollY) { // if scroll down hide the navbar
        setHidden(true);
      } else { // if scroll up show the navbar
        setHidden(false);
      }

      if (window.scrollY > 100) { // shrink navbar after 100px scroll
        setShrunk(true);
      } else {
        setShrunk(false);
      }

      setLastScrollY(window.scrollY);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', controlNavbar);

      // cleanup function
      return () => {
        window.removeEventListener('scroll', controlNavbar);
      };
    }
  }, [lastScrollY]);

  const navItems = isAuthenticated ? [
    { name: 'Dashboard', path: '/' },
    { name: 'Profile', path: '/profile' },
    { name: 'Matchmaking', path: '/matchmaking' },
  ] : [
    { name: 'Login', path: '/login' },
    { name: 'Register', path: '/register' },
  ];

  return (
    <>
      <GlassBackground />
      <AppBar
        position="fixed"
        sx={{
          background: 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(25px)',
          border: '1px solid rgba(255,255,255,0.15)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.2)',
          margin: '10px',
          width: 'calc(100% - 20px)',
          top: hidden ? '-80px' : 0, // Auto-hide/reveal
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 1000,
          transition: 'top 0.3s ease-in-out, height 0.3s ease-in-out, border-radius 0.3s ease-in-out',
          height: shrunk ? '60px' : '80px', // Shrink effect
          borderRadius: shrunk ? '8px' : '16px',
        }}
      >
        <Toolbar disableGutters sx={{ minHeight: shrunk ? '60px' : '80px', paddingX: { xs: '10px', sm: '20px' } }}>
          <Box
                        sx={{
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(255,255,255,0.05)', // Glass bubble for logo
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
              transition: 'all 0.3s ease-in-out',
              height: '40px',
              padding: '8px 16px',
            }}
          >
            <Typography variant="h6" component="div" sx={{ color: '#ffffff', fontWeight: 700, textShadow: '0 0 8px rgba(255,255,255,0.5)' }}>
              AI Skill Marketplace
            </Typography>
          </Box>
          {isMobile ? (
            <>
              <IconButton
                color="inherit"
                aria-label="menu"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleMenu}
              >
                <MenuIcon />
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                keepMounted
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={Boolean(anchorEl)}
                onClose={handleClose}
              >
                {navItems.map((item) => (
                  <MenuItem
                    key={item.name}
                    onClick={handleClose}
                    component={Link}
                    to={item.path}
                    sx={{
                      color: location.pathname === item.path ? theme.palette.primary.main : 'inherit',
                      fontWeight: location.pathname === item.path ? 700 : 400,
                      borderBottom: location.pathname === item.path ? `2px solid ${theme.palette.primary.main}` : 'none',
                      textShadow: location.pathname === item.path ? `0 0 8px ${theme.palette.primary.main}` : 'none',
                    }}
                  >
                    {item.name}
                  </MenuItem>
                ))}
                {isAuthenticated && (
                  <MenuItem onClick={handleLogout}>Logout</MenuItem>
                )}
              </Menu>
            </>
          ) : (
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', marginLeft: 'auto' }}>
              {navItems.map((item) => (
                <Button
                  key={item.name}
                  color="inherit"
                  component={Link}
                  to={item.path}
                  sx={{
                    minWidth: '120px',
                    height: '40px',
                    padding: '8px 16px',
                    background: 'rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(25px)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '8px',
                    color: location.pathname === item.path ? theme.palette.primary.main : '#ffffff',
                    fontWeight: location.pathname === item.path ? 700 : 400,
                    textShadow: location.pathname === item.path ? `0 0 8px ${theme.palette.primary.main}` : 'none',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      borderBottom: `2px solid ${theme.palette.primary.main}`,
                      textShadow: `0 0 8px ${theme.palette.primary.main}`,
                      background: 'rgba(255,255,255,0.15)',
                    },
                  }}
                >
                  {item.name}
                </Button>
              ))}
              {isAuthenticated && (
                <Button color="inherit" onClick={handleLogout}
                  sx={{
                    minWidth: '120px',
                    height: '40px',
                    padding: '8px 16px',
                    background: 'rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(25px)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    borderRadius: '8px',
                    color: '#ffffff',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      borderBottom: `2px solid ${theme.palette.primary.main}`,
                      textShadow: `0 0 8px ${theme.palette.primary.main}`,
                      background: 'rgba(255,255,255,0.15)',
                    },
                  }}
                >
                  Logout
                </Button>
              )}
            </Box>
          )}
        </Toolbar>
      </AppBar>
      <main style={{ paddingTop: '80px' }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={isAuthenticated ? <Dashboard key={Date.now()} /> : <Login />} />
          <Route path="/projects/new" element={isAuthenticated ? <ProjectForm /> : <Login />} />
          <Route path="/profile" element={isAuthenticated ? <ProfileForm /> : <Login />} />
          <Route path="/projects/:id" element={isAuthenticated ? <ProjectDetails /> : <Login />} />
          <Route path="/matchmaking" element={isAuthenticated ? <Matchmaking /> : <Login />} />
        </Routes>
      </main>
    </>
  );
};

export default MainLayout;
