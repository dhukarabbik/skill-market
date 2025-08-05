import React, { useState, useEffect } from 'react';
import { Typography, Container, Box, Button, FormControl, InputLabel, Select, MenuItem, SelectChangeEvent } from '@mui/material';

interface Project {
  id: number;
  title: string;
  description: string;
}

interface Freelancer {
  user_id: number;
  email: string;
  skills: string[];
}

const Matchmaking: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [freelancers, setFreelancers] = useState<Freelancer[]>([]);
  const [selectedProject, setSelectedProject] = useState<number | string>('');
  const [selectedFreelancer, setSelectedFreelancer] = useState<number | string>('');
  const [matchScore, setMatchScore] = useState<number | null>(null);

  const currentSelectedProject = projects.find(p => p.id === selectedProject);
  const currentSelectedFreelancer = freelancers.find(f => f.user_id === selectedFreelancer);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return;

        // Fetch projects
        const projectsResponse = await fetch('http://localhost:3001/api/projects', {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        if (projectsResponse.ok) {
          const data = await projectsResponse.json();
          console.log('Fetched projects for matchmaking:', data);
          setProjects(data);
        }

        // Fetch freelancers
        const freelancersResponse = await fetch('http://localhost:3001/api/freelancers', {
          headers: { 'Authorization': `Bearer ${token}` },
        });
        if (freelancersResponse.ok) {
          const data = await freelancersResponse.json();
          console.log('Fetched freelancers for matchmaking:', data);
          setFreelancers(data);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, []);

  const handleMatch = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token || !selectedProject || !selectedFreelancer) return;

      const response = await fetch('http://localhost:3001/api/match', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          projectId: selectedProject,
          freelancerId: selectedFreelancer,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setMatchScore(data.score);
      } else {
        const errorData = await response.json();
        console.error('Matching failed:', errorData);
        alert(errorData.message || 'Matching failed');
      }
    } catch (error) {
      console.error('Error during matching:', error);
      alert('An error occurred during matching.');
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          AI Matchmaking
        </Typography>

        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel id="project-select-label">Select Project</InputLabel>
          <Select
            labelId="project-select-label"
            id="project-select"
            value={selectedProject}
            label="Select Project"
            onChange={(e: SelectChangeEvent<number | string>) => setSelectedProject(e.target.value)}
          >
            {projects.map((project) => (
              <MenuItem key={project.id} value={project.id}>
                {project.title}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {currentSelectedProject && (
          <Box sx={{ mb: 2, p: 2, border: '1px solid #eee', borderRadius: '4px' }}>
            <Typography variant="subtitle1">Project Details:</Typography>
            <Typography variant="body2"><strong>Title:</strong> {currentSelectedProject.title}</Typography>
            <Typography variant="body2"><strong>Description:</strong> {currentSelectedProject.description}</Typography>
          </Box>
        )}

        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel id="freelancer-select-label">Select Freelancer</InputLabel>
          <Select
            labelId="freelancer-select-label"
            id="freelancer-select"
            value={selectedFreelancer}
            label="Select Freelancer"
            onChange={(e: SelectChangeEvent<number | string>) => setSelectedFreelancer(e.target.value)}
          >
            {freelancers.map((freelancer) => (
              <MenuItem key={freelancer.user_id} value={freelancer.user_id}>
                {freelancer.email} ({freelancer.skills ? freelancer.skills.join(', ') : 'No skills'})
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {currentSelectedFreelancer && (
          <Box sx={{ mb: 2, p: 2, border: '1px solid #eee', borderRadius: '4px' }}>
            <Typography variant="subtitle1">Freelancer Details:</Typography>
            <Typography variant="body2"><strong>Email:</strong> {currentSelectedFreelancer.email}</Typography>
            <Typography variant="body2"><strong>Skills:</strong> {currentSelectedFreelancer.skills ? currentSelectedFreelancer.skills.join(', ') : 'No skills'}</Typography>
          </Box>
        )}

        <Button
          variant="contained"
          color="primary"
          onClick={handleMatch}
          disabled={!selectedProject || !selectedFreelancer}
          sx={{ mt: 2 }}
        >
          Find Match Score
        </Button>

        {matchScore !== null && (
          <Box sx={{ mt: 4, p: 2, border: '1px solid #ccc', borderRadius: '8px' }}>
            <Typography variant="h6">Match Score: {matchScore.toFixed(2)}</Typography>
            <Typography variant="body2" color="text.secondary">
              (A higher score indicates a better match)
            </Typography>
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default Matchmaking;
