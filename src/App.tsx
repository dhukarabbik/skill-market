import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import theme from './theme';
import './App.css';
import MainLayout from './components/MainLayout';

function App() {
  return (
    <Router>
      <ThemeProvider theme={theme}>
        <MainLayout />
      </ThemeProvider>
    </Router>
  );
}

export default App;