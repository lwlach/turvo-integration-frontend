import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import CreateLoad from './components/CreateLoad';
import ListLoads from './components/ListLoads';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav>
          <Link to="/">List Loads</Link>
          <Link to="/create">Create Load</Link>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<ListLoads />} />
            <Route path="/create" element={<CreateLoad />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

