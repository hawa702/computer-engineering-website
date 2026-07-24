import React from 'react';
import imgSection from '../img/capture12.png';


function Section1_4() {
  return (
    <section style={{backgroundColor:'#faf6f8ff' ,padding: '30px', borderRadius: '10px', margin: '50px 0' }}>
      <div style={{
        display: 'flex',
        alignItems: 'stretch',
        gap: '20px',
        flexWrap: 'wrap',
        flexDirection: 'row-reverse'

    }}>



<div style={{ flex: '1 1 300px', height: 'auto' }}>
        <img 
          src={imgSection} 
          alt="Présentation L2I" 
          style={{ width: '100%', height: 'auto', borderRadius: '10px', objectFit: 'contain' }}
        />
      </div>
      <div style={{ flex: 1, width: '300px' }} >
      <h2 style={{color:'black'}}><u>Pourquoi choisir cette filière</u></h2>
      <p><span style={{color:'#2cb810ff'}}>La L2I</span> offre une formation de qualité avec des enseignants expérimentés, des projets pratiques, et des partenariats avec des entreprises. Elle prépare les étudiants à répondre aux défis du monde numérique en évolution rapide.</p>
      </div>
      </div>
    </section>
  );
};

export default Section1_4;
