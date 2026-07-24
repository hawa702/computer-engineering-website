import React, { useState } from 'react';
import NiveauComponent from '../components/NiveauComponent';
import Form1 from '../components/Form1';

function Page2() {
  const niveaux = ['L1', 'L2', 'L3'];
  const [niveauxData, setNiveauxData] = useState({
    'L1': [
        { nom: 'Mathématiques discrete', description:'Introduction aux structures mathématiques utilisées en informatique : ensembles, relations, graphes, logique, combinatoire.' },
        { nom: 'Mathématiques pour informatique', description: 'Outils mathématiques essentiels pour comprendre les bases de la programmation, de l’algorithmique et du traitement de données.' },
        { nom: 'Programmation', description: 'Apprentissage des bases du code : variables, conditions, boucles, fonctions et résolution de problèmes informatiques.' },
        { nom: 'Algorithme', description: 'Étude des méthodes pour résoudre efficacement un problème : étapes, logique, optimisation et analyse du temps d’exécution.' },
        { nom: 'ATO', description: 'Compréhension du fonctionnement interne d’un ordinateur : processeur, mémoire, instructions, composants matériels.' },
        { nom: 'Systeme d\'exploitation', description: 'Découverte du rôle d’un OS : gestion des fichiers, mémoire, processus, utilisateurs et interface avec le matériel.' },
        { nom: 'Technique d\'expression', description: 'Amélioration de la rédaction et de la communication écrite/orale en français : vocabulaire, structure, argumentation.' },
        { nom: 'Anglais 1 et 2', description: 'Introduction à l’anglais technique : vocabulaire informatique, expressions courantes, compréhension et communication de base.' }

    ],
    
    
    'L2': [{ nom: 'Réseau locaux', description: 'Bases du fonctionnement d’un réseau informatique : câblage, adressage IP, commutation, protocoles et configuration simple.' },
            { nom: 'Base de donnée', description: 'Introduction aux systèmes de gestion de bases de données : création de tables, requêtes SQL, organisation et manipulation des données.' },
            { nom: 'Administration Systéme', description: 'Principes pour gérer un système informatique : installation, configuration, gestion des utilisateurs, sécurité et maintenance.' },
            { nom: 'complexe Algorithmique', description: 'Étude du temps et de l’espace nécessaires à l’exécution d’un algorithme pour évaluer son efficacité.' },
            { nom: 'Developpement web', description: 'Bases de la création d’interfaces web avec HTML, CSS et JavaScript : mise en page, interaction et design responsive.' },
            { nom: 'Analyse combinatoire', description: 'Méthodes pour compter, organiser et analyser des structures discrètes : arrangements, permutations, combinaisons, probabilités simples.' },
            { nom: 'POO', description: 'Apprentissage de la programmation basée sur les objets : classes, attributs, méthodes, héritage, encapsulation.' },
            { nom: 'Service réseau', description: 'Découverte et configuration des services essentiels d’un réseau : DNS, DHCP, serveur web, partage de fichiers, authentification.' },
            { nom: 'Anglais 3 et 4', description: 'Perfectionnement de l’anglais technique : compréhension avancée, rédaction professionnelle, vocabulaire informatique et communication fluide.' }


    ],



    'L3': [{ nom: 'Reseaux sans fil', description: 'Principes des communications sans fil : Wi-Fi, Bluetooth, mobile, sécurité et performances des réseaux.' },
            { nom: 'Optionnel RS', description: 'Module au choix orienté réseaux et systèmes, approfondissant des notions spécifiques selon le parcours.' },
            { nom: 'Base de donnée', description: 'Conception et gestion des bases de données : modélisation, requêtes, optimisation et sécurité des données.' },
            { nom: 'Entrepreneuriat', description: 'Initiation à la création de projets et d’entreprises : idées innovantes, business model, gestion et esprit entrepreneurial.' },
            { nom: 'Développement mobile', description: 'Bases de la création d’applications mobiles : interfaces, logique applicative et interaction avec les appareils mobiles.' },
            { nom: 'Format Échange de Données', description: 'Étude des formats utilisés pour échanger des données entre systèmes : JSON, XML, CSV et notions d’interopérabilité.' },
            { nom: 'IOT', description: 'Introduction aux objets connectés : capteurs, communication, collecte de données et applications intelligentes.' },
            { nom: 'Anglais', description: 'Développement des compétences en compréhension et communication en anglais, avec un vocabulaire technique lié à l’informatique.' },
            { nom: 'Base des telecoms', description: 'Fondements des systèmes de télécommunications : signaux, transmission, modulation et supports de communication.' },
            { nom: 'Optionnel GL', description: 'Module optionnel orienté génie logiciel, abordant des techniques avancées de développement et de conception logicielle.' },
            { nom: 'Development d"application N tiers', description: 'Architecture des applications réparties en plusieurs couches : présentation, logique métier et accès aux données.' },
            { nom: 'Architecture des logiciels', description: 'Étude des structures logicielles : styles architecturaux, patterns, modularité et qualité des applications.' }

          ]
  });

  const handleAddEnseignement = (newEnseignement) => {
    setNiveauxData(prev => ({
      ...prev,
      [newEnseignement.niveau]: [...prev[newEnseignement.niveau], { nom: newEnseignement.nom, description: newEnseignement.description }]
    }));
  };

  return (
    <div style={{ textAlign:'center', marginTop: '50px' }} >
      <h1 style={{
          backgroundColor: '#25b343ff', 
          color: 'white',              
          padding: '10px 20px',        
          borderRadius: '8px',         
          display: 'inline-block',   
          position:'center' ,
            
        }}
      >LES NIVEAUX</h1>
      <p>Le cursus comprend les niveaux de Licence 1 à Licence 3, avec la possibilité de choisir entre le génie logiciel et les réseaux en troisième année.</p>
      <NiveauComponent niveauxData={niveauxData} />
      <Form1 onAddEnseignement={handleAddEnseignement} niveaux={niveaux} />
    </div>
  );
};

export default Page2;
