import React from 'react';
import { useNavigate } from 'react-router-dom';

const AgeSelectionPage = () => {
  const navigate = useNavigate();
  console.log('AgeSelectionPage rendered');

  const handleCardClick = (route) => {
    console.log('Card clicked, navigating to:', route);
    navigate(route);
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      padding: '2rem',
      backgroundColor: '#fef3c7'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Page Title */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1 style={{ 
            fontSize: '3rem', 
            fontWeight: 'bold', 
            color: '#1f2937',
            marginBottom: '1rem'
          }}>
            Choose an Adventure!
          </h1>
          <p style={{ 
            fontSize: '1.5rem', 
            color: '#4b5563'
          }}>
            Select your age group to unlock the perfect creative experience
          </p>
        </div>

        {/* Age Group Cards */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          {/* Card 1 */}
          <div 
            onClick={() => handleCardClick('/storytime')}
            style={{
              backgroundColor: '#3b82f6',
              color: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              textAlign: 'center',
              cursor: 'pointer',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
            }}
          >
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📚</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              Ages 2–5: Storytime Engine
            </h3>
            <p>Create and listen to magical audio stories.</p>
          </div>

          {/* Card 2 */}
          <div 
            onClick={() => handleCardClick('/drawing')}
            style={{
              backgroundColor: '#8b5cf6',
              color: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              textAlign: 'center',
              cursor: 'pointer',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
            }}
          >
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎨</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              Ages 5–8: Drawing Module
            </h3>
            <p>Bring your ideas to life on a digital canvas.</p>
          </div>

          {/* Card 3 */}
          <div 
            onClick={() => handleCardClick('/quiz')}
            style={{
              backgroundColor: '#ec4899',
              color: 'white',
              padding: '2rem',
              borderRadius: '1rem',
              textAlign: 'center',
              cursor: 'pointer',
              boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
            }}
          >
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>💡</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              Ages 9–12: Summarization + Quiz
            </h3>
            <p>Learn about new topics and test your knowledge.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgeSelectionPage;
