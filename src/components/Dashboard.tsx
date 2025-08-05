import React, { useState, useEffect } from 'react';
import { Typography, Container, Box, Button, Card, CardContent, Grid } from '@mui/material';
import { Link } from 'react-router-dom';
import io from 'socket.io-client';

const socket = io('http://localhost:3001');

interface Project {
  id: number;
  title: string;
  description: string;
  budget: number;
  client_id: number;
  created_at: string;
}

const Dashboard: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:3001/api/projects', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (response.ok) {
          const data = await response.json();
          console.log('Received projects:', data); // <-- ADDING LOG
          setProjects(data);
        } else {
          console.error('Failed to fetch projects');
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
      }
    };
    fetchProjects();

    socket.on('newProject', (newProject: Project) => {
      setProjects((prevProjects) => [newProject, ...prevProjects]);
    });

    return () => {
      socket.off('newProject');
    };
  }, []);

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Project Dashboard
        </Typography>
        <Typography variant="subtitle1" gutterBottom>
          Welcome! You are currently logged in as a client. To become a freelancer and bid on projects, please create a freelancer profile.
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 4 }}>
          <Button variant="contained" color="primary" component={Link} to="/projects/new">
            Post New Project
          </Button>
          <Button variant="contained" color="secondary" component={Link} to="/profile">
            Become a Freelancer
          </Button>
        </Box>

        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom>
            Available Projects
          </Typography>
          <Grid container spacing={3}>
            {projects.map((project) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={project.id}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" component="div">
                      {project.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {project.description}
                    </Typography>
                    <Typography variant="body1" sx={{ mt: 1 }}>
                      Budget: ${project.budget}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Posted: {new Date(project.created_at).toLocaleDateString()}
                    </Typography>
                    <Button size="small" component={Link} to={`/projects/${project.id}`} sx={{ mt: 1 }}>
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </Container>
  );
};

export default Dashboard;
