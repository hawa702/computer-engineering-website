import React from 'react';
import imgSection from '../img/capture11.png'; 


function Section1_2() {
  return (
    <section style={{ backgroundColor: '#faf6f8ff', padding: '30px', borderRadius: '10px', margin: '50px 0' }}>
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
        
        <div style={{ flex: 1, width: '300px' }}>

      <h2 style={{color:'black'}}><u>Conditions d’admission</u></h2>
      <p>Pour être admis en L2I, les candidats doivent avoir obtenu<br></br><br></br>
      un baccalauréat scientifique ou équivalent,<br></br><br></br> avec une moyenne minimale de 12/20.
       Des tests d'admission peuvent être requis, incluant des épreuves en mathématiques et en logique.</p>
      </div>
      </div>

    </section>
  );
};

export default Section1_2;
