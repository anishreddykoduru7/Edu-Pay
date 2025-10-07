import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Students from './components/Students';
import Teachers from './components/Teachers';
import './App.css';

function App() {
  return (
    <Router>
      <div>
        <nav className="navbar">
          <Link to="/students" className="nav-link">Students</Link>
          <Link to="/teachers" className="nav-link">Teachers</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Navigate to="/students" replace />} />
          <Route path="/students" element={<Students />} />
          <Route path="/teachers" element={<Teachers />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
