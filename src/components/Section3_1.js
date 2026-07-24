import React from 'react';
import imgSectionn from '../img/capture15.png';

function Section3_1() {
  return (
    <section style={{backgroundColor:'#f5f8faff',padding: '30px', borderRadius: '10px', margin: '50px 0' }}>
      <div style={{
        display: 'flex',
        alignItems: 'stretch',
        gap: '20px',
        flexWrap: 'wrap',
        flexDirection: 'column',
        textAlign:'center',
        width:'100%'

    }}>
      <div style={{ textAlign:'center', width:'100%'}}>
        <img src={imgSectionn}
        style={{ width: '100%', height: '100%', borderRadius: '10px', objectFit: 'cover'}}/>
      </div>


      <div style={{ flex: 1, width: '100%',textAlign:'center'}} >

      <h2 style={{color:'black'}}><u>Présentation du département</u></h2>
      <p style={{fontSize:'30px'     }}>Le département d’informatique de l'uasz(Université Assane Seck de Ziguinchor) propose des formations solides allant de la Licence au Master, axées sur la conception logicielle, les réseaux, la cybersécurité et l’innovation.<br></br> 
      Les diplômés bénéficient d’un excellent taux d’insertion professionnelle (≈90 %) et d’une pédagogie moderne adaptée aux besoins du marché.</p>
      </div>
      <div>
        <h1 style={{color:'black'}}><u>Formations proposées</u></h1>

      <p style={{fontSize:'30px' }}>
        <u>Licence Informatique</u><br></br>
        Durée : 3 ans<br></br>

        Objectifs :<br></br>

        Concevoir des systèmes informatiques efficaces et sécurisés<br></br>

        Déployer des architectures logicielles et réseaux<br></br>

        Assurer l’audit et la cybersécurité des SI<br></br>

        Points forts :<br></br>

        Taux de réussite : 85–95 %<br></br>

        Insertion professionnelle : ≈90 %<br></br>

        Équilibre entre bases théoriques et pratiques<br></br><br></br>

        <u>Master Informatique</u><br></br>
        Spécialités : Génie Logiciel & Réseaux et Système<br></br>

        Objectifs : former des ingénieurs et cadres capables de relever les défis technologiques actuels<br></br>

        Contenu : technologies récentes (Spring Boot, React, Docker), apprentissage orienté projet, ouverture à l’entrepreneuriat</p>
      </div>
      </div>
    </section>
  );
};

export default Section3_1;
