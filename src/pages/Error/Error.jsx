import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Error.module.css';

const Error = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1); // Go back to previous page
  };

  const handleHome = () => {
    navigate('/'); // Go to Home
    window.scrollTo(0, 0);
  };

  return (
    <section className={styles.errorSection}>
      <div className={styles.content}>
        <h1 className={styles.errorCode}>404</h1>
        <h2 className={styles.title}>Page Not Found</h2>
        <p className={styles.message}>
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        
        <div className={styles.buttonGroup}>
          <button onClick={handleBack} className={styles.secondaryButton}>
            ← Go Back
          </button>
          <button onClick={handleHome} className={styles.primaryButton}>
            Return Home
          </button>
        </div>
      </div>
    </section>
  );
};

export default Error;