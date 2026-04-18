import React from 'react';
import { FaEnvelope, FaPhoneAlt, FaLinkedin, FaGithub } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        <div className="contact-content">
          <p className="contact-text">
            I am actively looking for my first professional opportunity as a <strong>Jr. Data Analyst</strong>. If my profile matches what you are looking for, or if you have any questions about my projects, feel free to reach out!
          </p>
          
          <div className="contact-methods">
            <a href="mailto:jesusrobleslopez1@gmail.com" className="contact-item">
              <FaEnvelope className="contact-icon" />
              <span>jesusrobleslopez1@gmail.com</span>
            </a>
            
            <a href="tel:+529516565729" className="contact-item">
              <FaPhoneAlt className="contact-icon" />
              <span>+52 951 656 5729</span>
            </a>
            
            <a href="https://www.linkedin.com/in/jesusrobleslopez" target="_blank" rel="noopener noreferrer" className="contact-item">
              <FaLinkedin className="contact-icon" />
              <span>LinkedIn</span>
            </a>
            
            <a href="https://github.com/JesusRobles97" target="_blank" rel="noopener noreferrer" className="contact-item">
              <FaGithub className="contact-icon" />
              <span>GitHub</span>
            </a>
          </div>
          
          <div className="contact-cta">
            <a href="mailto:jesusrobleslopez1@gmail.com" className="btn btn-primary">Send me an email</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
