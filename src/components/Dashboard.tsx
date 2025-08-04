import React, { useState, useEffect } from 'react';
import { Typography, Container, Box, Button, Card, CardContent, Grid } from '@mui/material';
import { Link } from 'react-router-dom';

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
        const response = await fetch('/api/projects', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (response.ok) {
          const data = await response.json();
          setProjects(data);
        } else {
          console.error('Failed to fetch projects');
        }
      } catch (error) {
        console.error('Error fetching projects:', error);
      }
    };
    fetchProjects();
  }, []);

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Project Dashboard
        </Typography>
        <Button variant="contained" color="primary" component={Link} to="/projects/new">
          Post New Project
        </Button>

        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom>
            Available Projects
          </Typography>
          <Grid container spacing={3}>
            {projects.map((project) => (
              <Grid xs={12} sm={6} md={4} key={project.id}>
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
