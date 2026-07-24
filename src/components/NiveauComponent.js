import React from 'react';
import TableEnseignement from './TableEnseignement';

function NiveauComponent({ niveauxData }) {
  return (
    <div>
      {Object.keys(niveauxData).map((niveau) => (
        <div key={niveau}>
          <h3>Niveau {niveau}</h3>
          <TableEnseignement data={niveauxData[niveau]} col1="Nom" col2="Description" />
        </div>
      ))}
    </div>
  );
};

export default NiveauComponent;
