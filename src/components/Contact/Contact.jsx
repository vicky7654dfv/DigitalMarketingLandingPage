import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Contact.module.css';
import contactVideo from '../../assets/Contact/verticalVid.mp4'; 

const Contact = () => {
  const videoRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(err => console.log("Video autoplay prevented", err));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic for form processing would go here
    // Redirecting to Error page as requested
    navigate('/Error');
  };

  return (
    <section className={styles.contactSection} id="contact-section">
      <div className={styles.container}>
        
        {/* Left Side: Vertical Video */}
        <div className={styles.videoWrapper}>
          <video
            ref={videoRef}
            src={contactVideo}
            className={styles.video}
            autoPlay
            muted
            loop
            playsInline
            width="100%"
            height="100%"
          />
          {/* Enhanced Overlay to mask low quality */}
          <div className={styles.videoOverlay}>
            <div className={styles.patternGrid}></div>
            <h3 className={styles.videoTitle}>Let's Build Something Great</h3>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className={styles.formWrapper}>
          <div className={styles.formHeader}>
            <h2 className={styles.title}>
              Get In <span className={styles.highlight}>Touch</span>
            </h2>
            <p className={styles.subtitle}>
              Ready to scale? Fill out the form below and our team will get back to you within 24 hours.
            </p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit} autoComplete="on">
            
            {/* Name Field */}
            <div className={styles.inputGroup}>
              <label htmlFor="contact-name" className={styles.label}>
                Full Name <span className={styles.required}>*</span>
              </label>
              <input 
                type="text" 
                id="contact-name" 
                name="name" 
                className={styles.input} 
                placeholder="John Doe" 
                required 
                autoComplete="name"
              />
            </div>

            {/* Email Field */}
            <div className={styles.inputGroup}>
              <label htmlFor="contact-email" className={styles.label}>
                Work Email <span className={styles.required}>*</span>
              </label>
              <input 
                type="email" 
                id="contact-email" 
                name="email" 
                className={styles.input} 
                placeholder="john@company.com" 
                required 
                autoComplete="email"
              />
            </div>

            {/* Service Selection */}
            <div className={styles.inputGroup}>
              <label htmlFor="contact-service" className={styles.label}>
                Interested Service
              </label>
              <select 
                id="contact-service" 
                name="service" 
                className={styles.select}
                defaultValue=""
              >
                <option value="" disabled>Select a service</option>
                <option value="seo">SEO Optimization</option>
                <option value="ppc">PPC Marketing</option>
                <option value="content">Content Strategy</option>
                <option value="web">Web Development</option>
              </select>
            </div>

            {/* Message Field */}
            <div className={styles.inputGroup}>
              <label htmlFor="contact-message" className={styles.label}>
                Project Details <span className={styles.required}>*</span>
              </label>
              <textarea 
                id="contact-message" 
                name="message" 
                className={styles.textarea} 
                placeholder="Tell us about your goals..." 
                required
                rows="4"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button type="submit" className={styles.submitButton}>
              Send Message
            </button>
            
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;