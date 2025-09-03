import React from 'react';

const QuizModule = () => {
  console.log('QuizModule rendered');
  
  return (
    <div style={{ 
      minHeight: '100vh', 
      padding: '2rem',
      backgroundColor: '#ecfdf5'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h1 style={{ 
          fontSize: '3rem', 
          fontWeight: 'bold', 
          color: '#1f2937',
          marginBottom: '2rem'
        }}>
          Quiz Module 🧠
        </h1>
        
        <p style={{ 
          fontSize: '1.5rem', 
          color: '#4b5563',
          marginBottom: '3rem'
        }}>
          Learn, summarize, and test your knowledge
        </p>
        
        <div style={{
          backgroundColor: 'white',
          padding: '2rem',
          borderRadius: '1rem',
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
        }}>
          <p style={{ fontSize: '1.25rem', color: '#6b7280' }}>
            Quiz functionality will be implemented here!
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuizModule;
