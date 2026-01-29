import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Team.module.css';
import member1 from '../../assets/Team/2.webp'; 
import member2 from '../../assets/Team/1.webp';

const Team = () => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate('/Error');
  };

  const leaders = [
    {
      id: 1,
      name: "Alex Sterling",
      role: "Chief Executive Officer",
      image: member1,
      bio: "A visionary strategist with 15+ years in digital transformation. Alex has led multiple Fortune 500 campaigns to record-breaking ROI.",
      social: "LinkedIn / Twitter"
    },
    {
      id: 2,
      name: "Sarah Vance",
      role: "Chief Marketing Officer",
      image: member2,
      bio: "The creative force behind our brand. Sarah combines data science with artistic direction to craft compelling global narratives.",
      social: "LinkedIn / Behance"
    }
  ];

  return (
    <section className={styles.teamSection} data-aos="fade-up">
      <div className={styles.container}>
        
        {/* Section Header */}
        <div className={styles.header}>
          <h2 className={styles.title}>
            Meet The <span className={styles.highlight}>Visionaries</span>
          </h2>
          <p className={styles.subtitle}>
            Driving innovation and strategy at the highest level.
          </p>
        </div>

        {/* Leaders Grid */}
        <div className={styles.grid}>
          {leaders.map((leader) => (
            <div key={leader.id} className={styles.card}>
              
              {/* Image Container */}
              <div className={styles.imageWrapper}>
                <img 
                  src={leader.image} 
                  alt={leader.name} 
                  className={styles.image} 
                />
                <div className={styles.overlay}></div>
              </div>
              
              {/* Content Container */}
              <div className={styles.content}>
                <div className={styles.infoTop}>
                  <h3 className={styles.name}>{leader.name}</h3>
                  <span className={styles.role}>{leader.role}</span>
                </div>
                
                <div className={styles.divider}></div>
                
                <p className={styles.bio}>{leader.bio}</p>
                
                <div className={styles.actionArea}>
                  <button className={styles.profileButton} onClick={handleNavigate}>
                    View Profile
                  </button>
                  <span className={styles.social}>{leader.social}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Team;