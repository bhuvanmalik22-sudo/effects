import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './NavBar.jsx';
import Home from './Home.jsx';
import Create from './Create.jsx';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className="content" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<Create />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;