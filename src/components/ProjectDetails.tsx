import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Typography, Container, Box, Card, CardContent, Button, TextField } from '@mui/material';
import Chat from './Chat'; // Import the Chat component

interface Project {
  id: number;
  title: string;
  description: string;
  budget: number;
  client_id: number;
  created_at: string;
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

const ProjectDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [bids, setBids] = useState<Bid[]>([]);
  const [bidAmount, setBidAmount] = useState<number | string>('');
  const [bidMessage, setBidMessage] = useState('');

  useEffect(() => {
    const fetchProjectAndBids = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          // Handle not authenticated
          return;
        }

        // Fetch project details
        const projectResponse = await fetch(`/api/projects/${id}`, {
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
        const bidsResponse = await fetch(`/api/projects/${id}/bids`, {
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
  }, [id]);

  const handleBidSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please log in to place a bid.');
        return;
      }

      const response = await fetch('/api/bids', {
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
        const bidsResponse = await fetch(`/api/projects/${id}/bids`, {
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

  if (!project) {
    return <Typography>Loading project details...</Typography>;
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {project.title}
        </Typography>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          Budget: ${project.budget}
        </Typography>
        <Typography variant="body1" paragraph>
          {project.description}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Posted: {new Date(project.created_at).toLocaleDateString()}
        </Typography>

        <Box sx={{ mt: 4 }}>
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
                </CardContent>
              </Card>
            ))
          )}
        </Box>

        {/* Chat Component Integration */}
        {project && bids.length > 0 && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h5" component="h2" gutterBottom>
              Project Chat
            </Typography>
            {/* For simplicity, let's assume chat is between the project owner and the first bidder for now */}
            {/* You would need more sophisticated logic to determine who is chatting with whom */}
            {/* For example, if current user is client, they chat with a selected freelancer. If current user is freelancer, they chat with the client. */}
            {/* Here, we'll just pass dummy data or the first available bid's freelancer and the project client */}
            {/* You'll need to implement logic to get the actual currentUser and otherUser based on context */}
            <Chat
              currentUser={{ id: 1, email: "currentuser@example.com" }} // Replace with actual current user data
              otherUser={{ id: bids[0].freelancer_id, email: bids[0].freelancer_email }} // Replace with actual other user data
              projectId={project.id}
            />
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default ProjectDetails;
