import React, { useState } from 'react';
import { TextField, Button, Typography, Container, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const ProjectForm: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState<number | string>('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !description || !budget) {
      alert('Please fill in all required fields.');
      return;
    }

    const parsedBudget = Number(budget);
    if (isNaN(parsedBudget)) {
      alert('Budget must be a valid number.');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:3001/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description, budget: parsedBudget }),
      });

      if (response.ok) {
        alert('Project posted successfully!');
        navigate('/'); // Redirect to dashboard
      } else {
        const errorData = await response.json();
        console.error('Failed to post project:', errorData);
        alert(errorData.message || 'Failed to post project');
      }
    } catch (error) {
      console.error('Error posting project:', error);
      alert('An error occurred while posting the project.');
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography component="h1" variant="h5">
          Post New Project
        </Typography>
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
          <TextField
            margin="normal"
            required
            fullWidth
            id="title"
            label="Project Title"
            name="title"
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="description"
            label="Project Description"
            name="description"
            multiline
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <TextField
            margin="normal"
            required
            fullWidth
            id="budget"
            label="Budget"
            name="budget"
            type="number"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 2 }}
          >
            Post Project
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default ProjectForm;
