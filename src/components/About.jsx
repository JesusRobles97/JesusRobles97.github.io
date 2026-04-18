import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              As a graduate in <strong>Applied Mathematics and Computing</strong> from the National Autonomous University of Mexico (UNAM), I have developed a solid analytical and quantitative foundation. Currently, I am expanding my knowledge by pursuing a Master's degree in <strong>Computer Science</strong> at the Center for Research and Advanced Studies (CINVESTAV).
            </p>
            <p>
              My goal is to apply my mathematical rigor and programming skills to extract actionable insights from data. I am looking to develop myself as a <strong>Jr. Data Analyst</strong>, where I can provide immediate value while continuing to grow professionally in a dynamic environment.
            </p>
            <p>
              When I'm not analyzing databases or training models, I enjoy exploring new technologies and staying up to date with the latest trends in Data Science.
            </p>
          </div>
          <div className="about-image-container">
            <div className="about-image-placeholder">
              <div className="math-pattern">
                {/* Abstract pattern to represent math/data */}
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <path fill="var(--accent-color)" opacity="0.2" d="M42.7,-68.8C54.1,-58.5,61.4,-43.3,68.6,-28.4C75.8,-13.4,83,1.3,79.5,14C76,26.7,61.9,37.3,49.2,46.8C36.4,56.3,25,64.5,11.3,68.8C-2.4,73.1,-18.4,73.3,-32.5,68.5C-46.6,63.6,-58.8,53.6,-66.4,40.9C-74,28.2,-77.1,12.9,-75.4,-1.8C-73.6,-16.5,-67.1,-30.5,-57.4,-41.8C-47.7,-53.1,-35,-61.7,-21.5,-65.4C-7.9,-69.1,6.5,-68,21.3,-64.7C36.1,-61.4,50.2,-55.9,42.7,-68.8Z" transform="translate(100 100)" />
                  <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill="var(--accent-color)" fontSize="2rem" fontWeight="bold">∑x²</text>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
