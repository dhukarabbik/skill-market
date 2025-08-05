import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Typography, Container, Box, Card, CardContent, Button, TextField, Grid } from '@mui/material';
import Chat from './Chat'; // Import the Chat component
import { jwtDecode } from 'jwt-decode';

interface Project {
  id: number;
  title: string;
  description: string;
  budget: number;
  client_id: number;
  created_at: string;
  awarded_to_id?: number; // Add awarded_to_id to Project interface
}

interface Bid {
  id: number;
  project_id: number;
  freelancer_id: number;
  freelancer_email: string;
  amount: number;
  message: string;
  created_at: string;
}

interface DecodedToken {
  id: number;
  email: string;
  // Add other properties if your token contains them
}

interface User {
  id: number;
  email: string;
}

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [bids, setBids] = useState<Bid[]>([]);
  const [bidAmount, setBidAmount] = useState<number | string>('');
  const [bidMessage, setBidMessage] = useState('');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [otherUser, setOtherUser] = useState<User | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded: DecodedToken = jwtDecode(token);
        setCurrentUser({ id: decoded.id, email: decoded.email });
      } catch (error) {
        console.error('Error decoding token:', error);
        setCurrentUser(null);
      }
    }
  }, []); // Run once on component mount to get current user

  useEffect(() => {
    const fetchProjectAndBids = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          // Handle not authenticated
          return;
        }

        // Fetch project details
        const projectResponse = await fetch(`http://localhost:3001/api/projects/${id}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (projectResponse.ok) {
          const projectData = await projectResponse.json();
          setProject(projectData);
        } else {
          console.error('Failed to fetch project details');
        }

        // Fetch bids for the project
        const bidsResponse = await fetch(`http://localhost:3001/api/projects/${id}/bids`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (bidsResponse.ok) {
          const bidsData = await bidsResponse.json();
          setBids(bidsData);
        } else {
          console.error('Failed to fetch bids');
        }
      } catch (error) {
        console.error('Error fetching project or bids:', error);
      }
    };
    fetchProjectAndBids();
  }, [id]); // Re-fetch project and bids when ID changes

  useEffect(() => {
    const determineOtherUser = async () => {
      if (currentUser && project) {
        let targetUserId: number | null = null;

        // Scenario 1: Current user is the client
        if (project.client_id === currentUser.id) {
          if (project.awarded_to_id) {
            // Client chatting with awarded freelancer
            targetUserId = project.awarded_to_id;
          } else if (bids.length > 0) {
            // Client chatting with the first bidder (if no one awarded yet)
            // You might want to refine this to allow client to select who to chat with
            targetUserId = bids[0].freelancer_id;
          }
        } 
        // Scenario 2: Current user is a freelancer
        else {
          // Check if current user is the awarded freelancer
          if (project.awarded_to_id === currentUser.id) {
            // Awarded freelancer chatting with client
            targetUserId = project.client_id;
          } 
          // Check if current user is a bidder (but not awarded)
          else if (bids.some(bid => bid.freelancer_id === currentUser.id)) {
            // Bidder chatting with client
            targetUserId = project.client_id;
          }
        }

        if (targetUserId) {
          try {
            const token = localStorage.getItem('token');
            if (!token) return;

            const userResponse = await fetch(`http://localhost:3001/api/users/${targetUserId}`, {
              headers: {
                'Authorization': `Bearer ${token}`,
              },
            });
            if (userResponse.ok) {
              const userData = await userResponse.json();
              setOtherUser({ id: targetUserId, email: userData.email });
            } else {
              console.error('Failed to fetch other user details');
              setOtherUser(null);
            }
          } catch (error) {
            console.error('Error fetching other user details:', error);
            setOtherUser(null);
          }
        } else {
          setOtherUser(null); // No valid other user to chat with
        }
      }
    };

    determineOtherUser();
  }, [currentUser, project, bids]); // Re-run when currentUser, project, or bids change

  const handleBidSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please log in to place a bid.');
        return;
      }

      const response = await fetch('http://localhost:3001/api/bids', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          project_id: project?.id,
          amount: Number(bidAmount),
          message: bidMessage,
        }),
      });

      if (response.ok) {
        alert('Bid placed successfully!');
        setBidAmount('');
        setBidMessage('');
        // Re-fetch bids to update the list
        const bidsResponse = await fetch(`http://localhost:3001/api/projects/${id}/bids`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (bidsResponse.ok) {
          const bidsData = await bidsResponse.json();
          setBids(bidsData);
        }
      } else {
        const errorData = await response.json();
        console.error('Failed to place bid:', errorData);
        alert(errorData.message || 'Failed to place bid');
      }
    } catch (error) {
      console.error('Error placing bid:', error);
      alert('An error occurred while placing the bid.');
    }
  };

  const handleAwardProject = async (freelancerId: number) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please log in to award a project.');
        return;
      }

      const response = await fetch(`http://localhost:3001/api/projects/${id}/award`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ freelancerId }),
      });

      if (response.ok) {
        alert('Project awarded successfully!');
        // You might want to update the UI to reflect the new project status
        // Re-fetch project details to get the updated awarded_to_id
        const projectResponse = await fetch(`http://localhost:3001/api/projects/${id}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (projectResponse.ok) {
          const projectData = await projectResponse.json();
          setProject(projectData);
        }
      } else {
        const errorData = await response.json();
        console.error('Failed to award project:', errorData);
        alert(errorData.message || 'Failed to award project');
      }
    } catch (error) {
      console.error('Error awarding project:', error);
      alert('An error occurred while awarding the project.');
    }
  };

  if (!project) {
    return <Typography>Loading project details...</Typography>;
  }

  return (
    <Container maxWidth="lg">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {project.title}
        </Typography>

        <Grid container spacing={4} direction={{ xs: 'column', md: 'row' }}>
          <Grid item xs={12} md={8}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Budget: ${project.budget}
            </Typography>
            <Typography variant="body1" paragraph>
              {project.description}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Posted: {new Date(project.created_at).toLocaleDateString()}
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Box sx={{ mt: { xs: 4, md: 0 } }}>
              <Typography variant="h5" component="h2" gutterBottom>
                Place a Bid
              </Typography>
              <Box component="form" onSubmit={handleBidSubmit} noValidate sx={{ mt: 1 }}>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="bidAmount"
                  label="Bid Amount"
                  name="bidAmount"
                  type="number"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                />
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  id="bidMessage"
                  label="Message to Client"
                  name="bidMessage"
                  multiline
                  rows={4}
                  value={bidMessage}
                  onChange={(e) => setBidMessage(e.target.value)}
                />
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{ mt: 3, mb: 2 }}
                >
                  Submit Bid
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Box sx={{ mt: 4 }}>
          <Typography variant="h5" component="h2" gutterBottom>
            Bids for this Project
          </Typography>
          {bids.length === 0 ? (
            <Typography>No bids yet. Be the first to bid!</Typography>
          ) : (
            bids.map((bid) => (
              <Card key={bid.id} sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="h6">Bid by: {bid.freelancer_email}</Typography>
                  <Typography variant="body1">Amount: ${bid.amount}</Typography>
                  <Typography variant="body2" color="text.secondary">Message: {bid.message}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Bid Placed: {new Date(bid.created_at).toLocaleDateString()}
                  </Typography>
                  {project.client_id === currentUser?.id && (
                    <Button
                      variant="contained"
                      color="primary"
                      sx={{ mt: 2 }}
                      onClick={() => handleAwardProject(bid.freelancer_id)}
                    >
                      Award Project
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </Box>

        {/* Chat Component Integration */}
        {currentUser && otherUser && project && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h5" component="h2" gutterBottom>
              Project Chat
            </Typography>
            <Chat
              currentUser={currentUser}
              otherUser={otherUser}
              projectId={project.id}
            />
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default ProjectDetails;
