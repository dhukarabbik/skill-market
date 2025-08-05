import React from 'react';
import { Box } from '@mui/material';

const GlassBackground: React.FC = () => {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        zIndex: -1, // Ensure it stays in the background
      }}
    >
      {/* Animated Glass Shapes */}
      <Box
        sx={{
          position: 'absolute',
          width: '250px',
          height: '250px',
          background: 'rgba(0,212,255,0.15)', // Electric blue glass
          backdropFilter: 'blur(15px)',
          borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
          animation: 'float1 20s infinite ease-in-out alternate',
          top: '15%',
          left: '10%',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
          border: '1px solid rgba(0,212,255,0.4)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: '200px',
          height: '200px',
          background: 'rgba(139,92,246,0.15)', // Purple glass
          backdropFilter: 'blur(15px)',
          borderRadius: '70% 30% 30% 70% / 70% 70% 30% 30%',
          animation: 'float2 25s infinite ease-in-out alternate',
          bottom: '10%',
          right: '10%',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
          border: '1px solid rgba(139,92,246,0.4)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: '180px',
          height: '180px',
          background: 'rgba(0,212,255,0.1)', // Electric blue glass
          backdropFilter: 'blur(15px)',
          borderRadius: '50%',
          animation: 'float3 18s infinite ease-in-out alternate',
          top: '40%',
          left: '5%',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
          border: '1px solid rgba(0,212,255,0.3)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: '150px',
          height: '150px',
          background: 'rgba(139,92,246,0.1)', // Purple glass
          backdropFilter: 'blur(15px)',
          borderRadius: '50%',
          animation: 'float4 22s infinite ease-in-out alternate',
          bottom: '20%',
          left: '20%',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
          border: '1px solid rgba(139,92,246,0.3)',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: '100px',
          height: '100px',
          background: 'rgba(0,212,255,0.08)', // Electric blue glass
          backdropFilter: 'blur(15px)',
          borderRadius: '50%',
          animation: 'float5 17s infinite ease-in-out alternate',
          top: '5%',
          right: '15%',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
          border: '1px solid rgba(0,212,255,0.2)',
        }}
      />

      {/* Particle System (Subtle moving dots/lines) */}
      {Array.from({ length: 50 }).map((_, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            width: '2px',
            height: '2px',
            background: 'rgba(255,255,255,0.4)',
            borderRadius: '50%',
            animation: `particle ${Math.random() * 10 + 5}s infinite linear ${Math.random() * 5}s`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.8 + 0.2,
          }}
        />
      ))}

      {/* Keyframe Animations */}
      <style>{`
        @keyframes float1 {
          0% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(80px, -50px) rotate(180deg); }
          100% { transform: translate(0, 0) rotate(360deg); }
        }
        @keyframes float2 {
          0% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(-60px, 70px) rotate(-180deg); }
          100% { transform: translate(0, 0) rotate(-360deg); }
        }
        @keyframes float3 {
          0% { transform: translate(0, 0); }
          50% { transform: translate(40px, 60px); }
          100% { transform: translate(0, 0); }
        }
        @keyframes float4 {
          0% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(70px, -40px) rotate(180deg); }
          100% { transform: translate(0, 0) rotate(360deg); }
        }
        @keyframes float5 {
          0% { transform: translate(0, 0); }
          50% { transform: translate(-50px, -30px); }
          100% { transform: translate(0, 0); }
        }
        @keyframes particle {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(-100vh); opacity: 0; }
        }
      `}</style>
    </Box>
  );
};

export default GlassBackground;