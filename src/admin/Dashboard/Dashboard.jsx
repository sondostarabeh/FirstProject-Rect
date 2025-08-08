import React from 'react';

const Dashboard = () => {
  const styles = {
    container: {
      maxWidth: '800px',
      margin: '4rem auto',
      padding: '2rem 3rem',
      backgroundColor: '#f0f4f8',
      borderRadius: '15px',
      boxShadow: '0 6px 15px rgba(0, 0, 0, 0.1)',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      textAlign: 'center',
      direction: 'rtl',
      color: '#1a1a1a',
    },
    heading: {
      fontSize: '2.5rem',
      marginBottom: '1rem',
      fontWeight: '700',
    },
    paragraph: {
      fontSize: '1.25rem',
      color: '#555',
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>ברוכה הבאה למערכת הניהול</h1>
      <p style={styles.paragraph}>בחרי פעולה מהצד כדי להתחיל</p>
    </div>
  );
};

export default Dashboard;
