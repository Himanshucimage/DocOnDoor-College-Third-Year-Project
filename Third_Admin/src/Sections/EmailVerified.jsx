import React from 'react';
import { useNavigate } from 'react-router-dom';

const EmailVerified = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>✅ Email Verified Successfully!</h1>
      <p style={styles.text}>You can now access all features of DocOnDoor.</p>
      <button onClick={handleGoHome} style={styles.button}>
        Go to Home
      </button>
    </div>
  );
};

const styles = {
  container: {
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    textAlign: 'center',
    padding: '20px',
  },
  heading: {
    color: '#10b981',
    fontSize: '28px',
    marginBottom: '10px',
  },
  text: {
    fontSize: '16px',
    color: '#4b5563',
    marginBottom: '20px',
  },
  button: {
    backgroundColor: '#2563eb',
    color: '#fff',
    padding: '10px 20px',
    fontSize: '16px',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
  },
};

export default EmailVerified;
