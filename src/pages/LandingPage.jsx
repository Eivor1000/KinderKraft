import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  console.log('LandingPage rendered');

  const handleLogin = () => {
    console.log('Login clicked, navigating to age-selection');
    navigate('/age-selection');
  };

  const handleSignUp = () => {
    console.log('Sign Up clicked, navigating to age-selection');
    navigate('/age-selection');
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '2rem',
      backgroundColor: '#fef3c7'
    }}>
      <div style={{ textAlign: 'center', maxWidth: '800px' }}>
        <h1 style={{ 
          fontSize: '3rem', 
          fontWeight: 'bold', 
          color: '#1f2937',
          marginBottom: '2rem'
        }}>
          Welcome to KinderKraft
        </h1>
        
        <p style={{ 
          fontSize: '1.5rem', 
          color: '#4b5563',
          marginBottom: '3rem'
        }}>
          An AI-powered assistant to foster creativity and self-expression in children.
        </p>
        
        <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button 
            onClick={handleLogin}
            style={{
              padding: '1rem 2rem',
              fontSize: '1.25rem',
              fontWeight: 'bold',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '9999px',
              cursor: 'pointer'
            }}
          >
            Login
          </button>
          
          <button 
            onClick={handleSignUp}
            style={{
              padding: '1rem 2rem',
              fontSize: '1.25rem',
              fontWeight: 'bold',
              backgroundColor: '#8b5cf6',
              color: 'white',
              border: 'none',
              borderRadius: '9999px',
              cursor: 'pointer'
            }}
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
