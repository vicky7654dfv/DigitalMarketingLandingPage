import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import CountUp from 'react-countup';
import styles from './Banner.module.css';
import bgVid from '../../assets/Banner/bgVid.mp4';

const Banner = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(error => {
        console.log("Video autoplay failed:", error);
      });
    }
  }, []);

  const handleNavigate = () => {
    navigate('/Error');
  };

  return (
    <section 
      className={`${styles.heroSection} fade-in`} 
      data-aos="fade-in" 
      data-aos-duration="1000"
    >
      {/* Background Video */}
      <div className={styles.videoContainer}>
        <video
          ref={videoRef}
          src={bgVid}
          className={styles.backgroundVideo}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className={styles.videoOverlay}></div>
      </div>

      {/* Hero Content */}
      <div className={styles.heroContent}>
        <div className={styles.contentWrapper}>
          
          <div className={styles.badge}>
            <span className={styles.badgeDot}></span>
            <span className={styles.badgeText}>Digital Growth Agency</span>
          </div>
          
          <h1 className={styles.heroTitle}>
            Scale Your Brand With
            <br />
            <span className={styles.titleHighlight}> Intelligent Data</span>
          </h1>
          
          <p className={styles.heroDescription}>
            We engineer high-performance marketing ecosystems. From predictive 
            analytics to conversion optimization, we turn traffic into revenue.
          </p>
          
          <div className={styles.ctaButtons}>
            <button 
              className={styles.primaryButton}
              onClick={handleNavigate}
            >
              <span className={styles.buttonText}>Start Growth</span>
              <span className={styles.buttonIcon}>→</span>
            </button>
            <button 
              className={styles.secondaryButton}
              onClick={handleNavigate}
            >
              <span className={styles.buttonText}>View Case Studies</span>
            </button>
          </div>

          {/* Stats Section */}
          <div className={styles.statsContainer}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>
                <CountUp end={350} suffix="%" duration={2.5} />
              </div>
              <div className={styles.statLabel}>Avg. ROI Increase</div>
            </div>
            
            <div className={styles.statDivider}></div>
            
            <div className={styles.statItem}>
              <div className={styles.statNumber}>
                <CountUp end={120} suffix="M+" duration={2.5} />
              </div>
              <div className={styles.statLabel}>Ad Spend Managed</div>
            </div>
            
            <div className={styles.statDivider}></div>
            
            <div className={styles.statItem}>
              <div className={styles.statNumber}>
                <CountUp end={95} suffix="%" duration={2.5} />
              </div>
              <div className={styles.statLabel}>Client Retention</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Banner;