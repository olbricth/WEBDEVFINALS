import React from 'react';

export default function Card({ title, value, change }) {
  const parsed = Number(change);
  const isPositive = !Number.isNaN(parsed) ? parsed >= 0 : true;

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
    change: {
      fontSize: '14px',
      fontWeight: 600,
      color: isPositive ? '#16a34a' : '#dc2626',
    },
  };

  return (
    <div style={styles.card}>
      <div style={styles.title}>{title}</div>
      <div style={styles.value}>{value}</div>
      {change !== undefined && (
        <div style={styles.change}>{isPositive ? '+' : ''}{change}%</div>
      )}
    </div>
  );
}