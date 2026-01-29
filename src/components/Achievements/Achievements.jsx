import React from 'react';
import styles from './Achievements.module.css';

const Achievements = () => {
  const achievements = [
    "$500M+ AD REVENUE",
    "300% AVERAGE ROI",
    "50+ GLOBAL AWARDS",
    "#1 RATED SEO AGENCY",
    "2M+ LEADS DELIVERED",
    "98% CLIENT RETENTION",
    "GOOGLE PREMIER PARTNER",
    "24/7 ENTERPRISE SUPPORT"
  ];

  return (
    <section className={styles.tickerSection}>
      <div className={styles.trackContainer}>
        {/* The Track moving Left to Right */}
        <div className={styles.track}>
          
          {/* Content Set 1 */}
          <div className={styles.content}>
            {achievements.map((item, index) => (
              <React.Fragment key={index}>
                <span className={styles.text}>{item}</span>
                <span className={styles.separator}>✦</span>
              </React.Fragment>
            ))}
          </div>

          {/* Content Set 2 (Duplicate for infinite loop) */}
          <div className={styles.content}>
            {achievements.map((item, index) => (
              <React.Fragment key={`dup-${index}`}>
                <span className={styles.text}>{item}</span>
                <span className={styles.separator}>✦</span>
              </React.Fragment>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Achievements;