import React from 'react';
import { Routes, Route } from 'react-router-dom';
import SearchPage from './components/SearchPage';
import DetailPage from './components/DetailPage';

// --- MAIN APP COMPONENT ---

function App() {
  return (
    <div className="min-h-screen bg-indigo-100 text-indigo-900 font-sans">
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/anime/:animeId" element={<DetailPage />} />
      </Routes>
      <footer className="text-center py-6 text-indigo-400">
          <p>Powered by the Jikan API. Built with passion.</p>
      </footer>
    </div>
  );
}

export default App;