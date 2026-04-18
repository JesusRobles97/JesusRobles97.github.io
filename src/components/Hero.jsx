import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-content">
        <p className="hero-greeting animate-fade-in delay-1">Hi, my name is</p>
        <h1 className="hero-name animate-fade-in delay-2">Jesús Robles López.</h1>
        <h2 className="hero-title animate-fade-in delay-3">Data Analyst <br/>& Applied Mathematician.</h2>
        <p className="hero-description animate-fade-in delay-3">
          I hold a Bachelor's degree in Applied Mathematics and Computing from <strong>UNAM</strong>, and I am currently finishing my Master's in Computer Science at <strong>CINVESTAV</strong>. I am passionate about transforming complex data into strategic decisions.
        </p>
        <div className="hero-cta animate-fade-in delay-3">
          <a href="#projects" className="btn btn-primary">View my projects</a>
          <a href="#contact" className="btn btn-outline" style={{marginLeft: '1rem'}}>Contact me</a>
        </div>
      </div>
      <div className="hero-background">
        <div className="glow glow-1"></div>
        <div className="glow glow-2"></div>
      </div>
    </section>
  );
};

export default Hero;
