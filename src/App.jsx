import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import AgeSelectionPage from './pages/AgeSelectionPage';
import StorytimeEngine from './pages/StorytimeEngine';
import DrawingModule from './pages/DrawingModule';
import QuizModule from './pages/QuizModule';

function App() {
  console.log('App component rendered');
  
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', backgroundColor: '#fef3c7' }}>
        <Navbar />
        <main style={{ width: '100%' }}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/age-selection" element={<AgeSelectionPage />} />
            <Route path="/storytime" element={<StorytimeEngine />} />
            <Route path="/drawing" element={<DrawingModule />} />
            <Route path="/quiz" element={<QuizModule />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
