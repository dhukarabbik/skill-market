import React from 'react';
import { Link, useNavigate, Route, Routes } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import Login from './Login';
import Register from './Register';
import Dashboard from './Dashboard';
import ProjectForm from './ProjectForm';
import ProfileForm from './ProfileForm';
import ProjectDetails from './ProjectDetails';
import Matchmaking from './Matchmaking';

const MainLayout: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const isAuthenticated = !!localStorage.getItem('token');

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            AI-Powered Skill Marketplace
          </Typography>
          {!isAuthenticated ? (
            <>
              <Button color="inherit" component={Link} to="/login">
                Login
              </Button>
              <Button color="inherit" component={Link} to="/register">
                Register
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/">
                Dashboard
              </Button>
              <Button color="inherit" component={Link} to="/profile">
                Profile
              </Button>
              <Button color="inherit" component={Link} to="/matchmaking">
                Matchmaking
              </Button>
              <Button color="inherit" onClick={handleLogout}>
                Logout
              </Button>
            </>
          )}
        </Toolbar>
      </AppBar>
      <main>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={isAuthenticated ? <Dashboard /> : <Login />} />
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
