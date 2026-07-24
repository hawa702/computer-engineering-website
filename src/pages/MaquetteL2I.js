import React from 'react';
import imgg from '../img/Capture120235.png'
import imggg from '../img/Capture120257.png'
import imgggg from '../img/Capture20325.png'

const MaquetteL2I = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px', backgroundColor: '#eaedf1ff' }}>
      <h1
        style={{
          backgroundColor: '#25b343ff',
          color: 'white',
          padding: '10px 20px',
          borderRadius: '8px',
          display: 'inline-block',
        }}
      >
        MAQUETTE DE LA L2I
      </h1>

      <div
        style={{
          maxWidth: '900px',
          margin: '30px auto',
          background: '#ffffff',
          padding: '20px',
          borderRadius: '12px',
          boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
          textAlign: 'left',
        }}
      >
        <p style={{ marginTop: 0 }}>
          Contenu de la maquette (à compléter) :
        </p>
        <ul>
          <li>
            Licence 1 : modules du semestre / liste des unités
            <div style={{ marginTop: '10px' }}>
              <img
                src={imgg}
                alt="Présentation L2I"
                style={{ width: '100%', height: 'auto', borderRadius: '10px', objectFit: 'contain' }}
              />
            </div>
          </li>

          <li>
            Licence 2 : modules du semestre / liste des unités
            <div style={{ flex: '1 1 300px', height: 'auto', marginTop: '10px' }}>
              <img
                src={imggg}
                alt="Présentation L2I"
                style={{ width: '100%', height: 'auto', borderRadius: '10px', objectFit: 'contain' }}
              />
            </div>
          </li>

          <li>
            Licence 3 : filières et options
            <div style={{ flex: '1 1 300px', height: 'auto', marginTop: '10px' }}>
              <img
                src={imgggg}
                alt="Présentation L2I"
                style={{ width: '100%', height: 'auto', borderRadius: '10px', objectFit: 'contain' }}
              />
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default MaquetteL2I;

