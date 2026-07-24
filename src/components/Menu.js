import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../img/WhatsApp Image 2025-12-10 at 12.34.21.jpeg';

import bg1 from '../img/images.jfif';
import bg2 from '../img/images2.jfif';
import bg3 from '../img/images3.jfif';
import bg4 from '../img/images4.jpeg'

const backgrounds = [bg1, bg2, bg3, bg4];

function Menu() {
  const [current, setCurrent] = useState(0);
  const location = useLocation(); // hook pour savoir la page courante

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % backgrounds.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Fonction pour savoir si un lien est actif
  const isActive = (path) => location.pathname === path;

  return (
    <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '10px' }}>
      {/* Background slider */}
      <div
        style={{
          backgroundImage: `url(${backgrounds[current]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          transition: 'background-image 1s ease-in-out',
          zIndex: 1
        }}
      ></div>

      {/* Overlay sombre */}
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0, width: '100%', height: '100%',
          backgroundColor: 'rgba(0,0,0,0.5)',
          zIndex: 2
        }}
      ></div>

      {/* Contenu du menu */}
      <nav
        style={{
          position: 'relative',
          zIndex: 3,
          padding: '40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          height:'300px'
        }}
      >
        {/* NOTE RWD: ajustements via classes (media queries) */}

        {/* Logo et titre */}
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
          <img
            src={logo}
            alt="Logo L2I"
            className="menu-logo"
            style={{
              height: '100px',
              marginRight: '20px',
              borderRadius: '15px',
              boxShadow: '0 6px 12px rgba(0,0,0,0.5)',
              border: '3px solid white',
            }}
          />
          <h1 className="menu-title" style={{ color: 'white', margin: 0, fontSize: '24px' }}>
            Bienvenu dans le site Licence en Ingénierie Informatique (L2I) de l'uasz
          </h1>

        </div>

        {/* Liens vers les pages */}
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <Link to="/" style={linkStyle(isActive('/'))}>Présentation L2I</Link>
          <Link to="/niveaux" style={linkStyle(isActive('/niveaux'))}>Les Niveaux</Link>
          <Link to="/departement" style={linkStyle(isActive('/departement'))}>Département Informatique</Link>
          <Link to="/maquette" style={linkStyle(isActive('/maquette'))}>Maquette L2I</Link>
        </div>
      </nav>
    </div>
  );
};

// Style dynamique selon si le lien est actif
const linkStyle = (active) => ({
  color: 'white',
  textDecoration: 'none',
  fontWeight: 'bold',
  fontSize: '18px',
  padding: '5px 10px',
  borderRadius: '5px',
  transition: 'background-color 0.3s',
  backgroundColor: active ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)',
});


export default Menu;
