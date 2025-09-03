import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  console.log('Navbar rendered');
  
  return (
    <nav style={{
      backgroundColor: '#fef3c7',
      padding: '1rem',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      borderBottomLeftRadius: '1rem',
      borderBottomRightRadius: '1rem'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Left side - Brand */}
          <div>
            <NavLink to="/" style={{
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: '#3b82f6',
              textDecoration: 'none'
            }}>
              KinderKraft
            </NavLink>
          </div>
          
          {/* Right side - Navigation Links */}
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <NavLink 
              to="/" 
              style={({ isActive }) => ({
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                textDecoration: 'none',
                color: isActive ? 'white' : '#4b5563',
                backgroundColor: isActive ? '#3b82f6' : 'transparent'
              })}
            >
              Home
            </NavLink>
            
            <NavLink 
              to="/age-selection" 
              style={({ isActive }) => ({
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                textDecoration: 'none',
                color: isActive ? 'white' : '#4b5563',
                backgroundColor: isActive ? '#3b82f6' : 'transparent'
              })}
            >
              Age Selection
            </NavLink>
            
            <NavLink 
              to="/storytime" 
              style={({ isActive }) => ({
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                textDecoration: 'none',
                color: isActive ? 'white' : '#4b5563',
                backgroundColor: isActive ? '#3b82f6' : 'transparent'
              })}
            >
              Storytime
            </NavLink>
            
            <NavLink 
              to="/drawing" 
              style={({ isActive }) => ({
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                textDecoration: 'none',
                color: isActive ? 'white' : '#4b5563',
                backgroundColor: isActive ? '#3b82f6' : 'transparent'
              })}
            >
              Drawing
            </NavLink>
            
            <NavLink 
              to="/quiz" 
              style={({ isActive }) => ({
                padding: '0.5rem 1rem',
                borderRadius: '9999px',
                textDecoration: 'none',
                color: isActive ? 'white' : '#4b5563',
                backgroundColor: isActive ? '#3b82f6' : 'transparent'
              })}
            >
              Quiz
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
