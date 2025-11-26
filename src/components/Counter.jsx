import React, { useEffect, useState } from 'react';

export default function Counter() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const styles = {
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '10px',
      padding: '24px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
      textAlign: 'center',
      minHeight: '150px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
    },
    title: {
      fontSize: '16px',
      fontWeight: 500,
      marginBottom: '10px',
      color: '#334155',
    },
    value: {
      fontSize: '26px',
      fontWeight: 700,
      marginBottom: '6px',
      color: '#0f172a',
      lineHeight: 1.2,
    },
    label: {
      fontSize: '14px',
      color: '#64748b',
      fontWeight: 500,
    },
  };

  return (
    <div style={styles.card}>
      <div style={styles.title}>Real-time Counter</div>
      <div style={styles.value}>{seconds}</div>
      <div style={styles.label}>Seconds elapsed</div>
    </div>
  );
}