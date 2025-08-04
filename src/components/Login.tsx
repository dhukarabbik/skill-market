import React, { useState, useEffect } from 'react';
import { TextField, Button, Typography, Container, Box, Fade } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const token = params.get('token');
    if (token) {
      localStorage.setItem('token', token);
      navigate('/');
    }
  }, [location, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3001/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      if (response.ok) {
        console.log('Login successful:', data);
        localStorage.setItem('token', data.token);
        navigate('/'); // Redirect to home or dashboard
      } else {
        console.error('Login failed:', data.message);
        alert(data.message || 'Login failed');
      }
    } catch (error) {
      console.error('Error during login:', error);
      alert('An error occurred during login.');
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = 'http://localhost:3001/api/auth/google';
  };

  const handleFacebookLogin = () => {
    window.location.href = 'http://localhost:3001/api/auth/facebook';
  };

  const handleMicrosoftLogin = () => {
    window.location.href = 'http://localhost:3001/api/auth/microsoft';
  };

  return (
    <Container maxWidth="sm">
      <Fade in={true} timeout={1000}>
        <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', p: 3, bgcolor: 'background.paper', borderRadius: '8px', boxShadow: 3 }}>
          <img src="/logo192.png" alt="Company Logo" style={{ width: '80px', height: '80px', marginBottom: '16px' }} />
          <Typography component="h1" variant="h5" color="primary.main">
            Login
          </Typography>
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              Login
            </Button>
          </Box>
          <Box sx={{ mt: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              sx={{ mb: 1 }}
              onClick={handleGoogleLogin}
            >
              Login with Google
            </Button>
            <Button
              fullWidth
              variant="outlined"
              sx={{ mb: 1 }}
              onClick={handleFacebookLogin}
            >
              Login with Facebook
            </Button>
            <Button
              fullWidth
              variant="outlined"
              sx={{ mb: 1 }}
              onClick={handleMicrosoftLogin}
            >
              Login with Microsoft
            </Button>
          </Box>
        </Box>
      </Fade>
    </Container>
  );
};

export default Login;