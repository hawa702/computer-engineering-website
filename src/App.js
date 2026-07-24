import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Menu from './components/Menu';
import Footer from './components/Footer';
import Page1 from './pages/Page1';
import Page2 from './pages/Page2';
import Page3 from './pages/Page3';
import MaquetteL2I from './pages/MaquetteL2I';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Menu />
        <Routes>
          <Route path="/" element={<Page1 />} />
          <Route path="/niveaux" element={<Page2 />} />
          <Route path="/departement" element={<Page3 />} />
          <Route path="/maquette" element={<MaquetteL2I />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

