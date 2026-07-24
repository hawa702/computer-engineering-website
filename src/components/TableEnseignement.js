import React from 'react';

function TableEnseignement({ data, col1, col2 }) {
  return (
    <div className="table-responsive">
      <table border="1" style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th style={{ backgroundColor: '#800000', color: 'white' }}>{col1}</th>
            <th style={{ backgroundColor: '#800000', color: 'white' }}>{col2}</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.nom}</td>
              <td>{item.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TableEnseignement;

