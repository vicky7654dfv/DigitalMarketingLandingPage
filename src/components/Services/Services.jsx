import React from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Services.module.css';

const Services = () => {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate('/Error');
  };

  const servicesData = [
    {
      id: "01",
      title: "Search Engine Optimization",
      description: "Dominate search rankings with our data-driven SEO strategies. We optimize technical architecture and content to drive organic traffic.",
      icon: "🔍"
    },
    {
      id: "02",
      title: "PPC & Performance Marketing",
      description: "Maximize ROI with precision-targeted ad campaigns. We manage spend across Google, Meta, and LinkedIn to ensure every dollar converts.",
      icon: "📈"
    },
    {
      id: "03",
      title: "Social Media Strategy",
      description: "Build a loyal community. We craft viral content and manage brand reputation to turn followers into brand ambassadors.",
      icon: "⚡"
    },
    {
      id: "04",
      title: "Content Marketing",
      description: "Storytelling that sells. From blogs to video production, we create high-value assets that position your brand as an industry authority.",
      icon: "✒️"
    },
    {
      id: "05",
      title: "Web Development",
      description: "Fast, secure, and conversion-focused websites. We build scalable digital experiences using the latest React and Node technologies.",
      icon: "💻"
    },
    {
      id: "06",
      title: "Data Analytics",
      description: "Stop guessing. We implement advanced tracking and custom dashboards to provide real-time insights into your growth metrics.",
      icon: "📊"
    }
  ];

  return (
    <section className={styles.servicesSection} data-aos="fade-up">
      <div className={styles.container}>
        
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.label}>Our Expertise</span>
          <h2 className={styles.title}>
            Digital Solutions for <br />
            <span className={styles.highlight}>Exponential Growth</span>
          </h2>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {servicesData.map((service) => (
            <div 
              key={service.id} 
              className={styles.card} 
              onClick={handleNavigate}
            >
              <div className={styles.cardHeader}>
                <span className={styles.icon}>{service.icon}</span>
                <span className={styles.number}>{service.id}</span>
              </div>
              
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.description}</p>
              
              <div className={styles.cardFooter}>
                <span className={styles.learnMore}>Learn More</span>
                <span className={styles.arrow}>→</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={styles.bottomCta}>
          <button className={styles.ctaButton} onClick={handleNavigate}>
            View All Services
          </button>
        </div>

      </div>
    </section>
  );
};

export default Services;