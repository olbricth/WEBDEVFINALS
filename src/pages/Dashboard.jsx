import React from 'react';
import Card from '../components/Card.jsx';
import Counter from '../components/Counter.jsx';

export default function Dashboard() {
  const styles = {
    wrap: {
      padding: '30px',
      backgroundColor: '#f1f5f9',
      flex: 1,
    },
    heading: {
      marginBottom: '24px',
    },
    title: {
      fontSize: '28px',
      fontWeight: 600,
      color: '#1e293b',
      marginBottom: '6px',
    },
    subtitle: {
      fontSize: '15px',
      color: '#64748b',
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, minmax(220px, 1fr))',
      gap: '24px',
      alignItems: 'stretch',
    },
    fullRow: {
      gridColumn: '1 / -1',
    },
  };

  return (
    <main style={styles.wrap}>
      <div style={styles.heading}>
        <h1 style={styles.title}>Dashboard Overview</h1>
        <p style={styles.subtitle}>Performance metrics and real-time activity</p>
      </div>
      <div style={styles.grid}>
        <Card title="Total Users" value="12,345" change={2.5} />
        <Card title="Revenue" value="$54,321" change={4.2} />
        <Card title="Active Sessions" value="892" change={-3.1} />
        <Card title="Conversion Rate" value="3.24%" change={2.6} />
        <div style={styles.fullRow}>
          <Counter />
        </div>
      </div>
    </main>
  );
}