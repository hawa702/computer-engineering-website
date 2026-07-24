import React from 'react';
import imgSection from '../img/Capture.png';

function Section1_1() {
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
          <h2 style={{color:'black'}}><u>Présentation de la L2I</u></h2>
          <p>
            <span style={{fontSize:'20px',color:'#2cb810ff'}}>La Licence d’Ingénierie Informatique (L2I)</span><br></br> est un programme d'études conçu pour former les étudiants en informatique.<br/>
            La L2I, en formation initiale sur trois (3) ans ou continue sur un (1) ou deux (2) ans, forme des informaticiens avec des débouchés de : <br></br><br></br>
            Développeur d’applications<br></br>
            Administrateur réseaux informatiques et des télécommunications<br></br>
            Administrateur de Bases de données<br></br>
            Architecte réseaux<br></br><br></br>
            L’accès à la partie publique pour les bacheliers de 2021 se fait via une pré-inscription sur la plateforme d’Orientation CampusEN.<br/>
            Pour la partie privée, Le nombre de places est limité à 25 étudiants et les dépôts de candidature se font :<br></br><br></br>
            - A Ziguinchor: auprès du secrétaire du département d’Informatique<br/>
            -  A Dakar: auprès du responsable du bureau de liaison de l’université Assane Seck, Rue 6X31, Médina (Immeuble Cheikh Seck au 4ème étage à l’aile gauche).
          </p>
        </div>
      </div>
    </section>
  );
};

export default Section1_1;
