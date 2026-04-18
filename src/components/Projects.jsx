import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const projectsList = [
    {
      title: "Uber Ride Cancellations & Operational Efficiency",
      description: "The dataset used for this analysis (ncr_ride_bookings.csv) was obtained from the public repository on Kaggle: Uber Ride Analytics Dashboard by Yashdev Laddha.",
      tags: ["Python", "Data Analysis", "Jupyter Notebook"],
      github: "https://github.com/JesusRobles97/Uber-Ride-Cancellations-Operational-Efficiency-Analysis",
      demo: "#",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Geospatial Demand Surge Pricing Optimization",
      description: "Uber ride demand optimization analysis. Exploring spatio-temporal datasets to identify rush hours, popular geospatial routes, and high-ticket zones to implement dynamic surge pricing.",
      tags: ["Python", "Geospatial Analysis", "Pandas"],
      github: "https://github.com/JesusRobles97/Geospatial-Demand-Surge-Pricing-Optimization",
      demo: "#",
      image: "https://images.unsplash.com/photo-1556155092-490a1ba16284?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "AES Algorithm in C",
      description: "This is the AES algorithm implemented in C. What is AES? The Advanced Encryption Standard (AES) is a symmetric block cipher chosen by the U.S. government to protect classified information. It is implemented in software and hardware throughout the world to encrypt sensitive data.",
      tags: ["C", "Cryptography", "Algorithms"],
      github: "https://github.com/JesusRobles97/AES",
      demo: "#",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">My Projects</h2>
        <div className="projects-grid">
          {projectsList.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Link"><FaGithub /></a>
                    {project.demo !== "#" && <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label="External Link"><FaExternalLinkAlt /></a>}
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="tag">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
