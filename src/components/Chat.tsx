import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { io, Socket } from 'socket.io-client';
import { TextField, Button, Box, Typography, Paper } from '@mui/material';

interface Message {
  id: number;
  sender_id: number;
  receiver_id: number;
  project_id: number;
  content: string;
  created_at: string;
}

interface User {
  id: number;
  email: string;
}

const Chat: React.FC<{ currentUser: User; otherUser: User; projectId: number }> = ({ currentUser, otherUser, projectId }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const socketRef = useRef<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize socket connection
    socketRef.current = io('http://localhost:3001'); // Connect to your backend socket.io server

    socketRef.current.emit('joinRoom', projectId); // Join a room specific to the project

    // Listen for incoming messages
    socketRef.current.on('message', (message: Message) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    });

    // Fetch message history
    const fetchMessages = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch(`/api/messages/${projectId}/${currentUser.id}/${otherUser.id}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (response.ok) {
          const data = await response.json();
          setMessages(data);
        } else {
          console.error('Failed to fetch message history');
        }
      } catch (error) {
        console.error('Error fetching message history:', error);
      }
    };

    fetchMessages();

    // Clean up on component unmount
    return () => {
      socketRef.current?.disconnect();
    };
  }, [currentUser, otherUser, projectId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim() && socketRef.current) {
      socketRef.current.emit('chatMessage', {
        senderId: currentUser.id,
        receiverId: otherUser.id,
        projectId: projectId,
        content: newMessage,
      });
      setNewMessage('');
    }
  };

  return (
    <Box sx={{ height: '400px', display: 'flex', flexDirection: 'column', border: '1px solid #ccc', borderRadius: '8px', overflow: 'hidden' }}>
      <Typography variant="h6" sx={{ p: 2, bgcolor: 'primary.main', color: 'white' }}>
        Chat with {otherUser.email}
      </Typography>
      <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 2 }}>
        {messages.map((msg) => (
          <Box key={msg.id} sx={{ display: 'flex', justifyContent: msg.sender_id === currentUser.id ? 'flex-end' : 'flex-start', mb: 1 }}>
            <Paper elevation={1} sx={{ p: 1.5, bgcolor: msg.sender_id === currentUser.id ? '#e0f7fa' : '#f0f0f0', borderRadius: '10px' }}>
              <Typography variant="body2">{msg.content}</Typography>
              <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.7rem' }}>
                {new Date(msg.created_at).toLocaleTimeString()}
              </Typography>
            </Paper>
          </Box>
        ))}
        <div ref={messagesEndRef} />
      </Box>
      <Box component="form" onSubmit={handleSendMessage} sx={{ p: 2, borderTop: '1px solid #ccc', display: 'flex' }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          sx={{ mr: 1 }}
        />
        <Button type="submit" variant="contained" color="primary">
          Send
        </Button>
      </Box>
    </Box>
  );
};

export default Chat;
