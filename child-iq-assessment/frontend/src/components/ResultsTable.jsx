import React from 'react';

export default function ResultsTable({ record }) {
  if (!record) return <p style={styles.empty}>Fill the form to see your result!</p>;

  return (
    <table style={styles.table}>
      <thead>
        <tr>
          <th>Name</th><th>Age</th><th>Logical</th><th>Memory</th>
          <th>Verbal</th><th>Spatial</th><th>Growth Level</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{record.name}</td><td>{record.age}</td><td>{record.logical}</td>
          <td>{record.memory}</td><td>{record.verbal}</td>
          <td>{record.spatial}</td><td>{record.growth_level}</td>
        </tr>
      </tbody>
    </table>
  );
}

/* ----- styles ----- */
const styles = {
  empty: { color: '#666', marginTop: '1rem' },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    marginTop: '1rem',
    background: '#fff6f6',
    borderRadius: '12px',
    overflow: 'hidden'
  }
};