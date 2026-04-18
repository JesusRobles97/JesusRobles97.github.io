import React from 'react';
import { FaPython, FaDatabase, FaChartBar, FaBrain, FaCode } from 'react-icons/fa';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Data Analysis",
      icon: <FaChartBar />,
      skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Tableau / PowerBI"]
    },
    {
      title: "Math & Stats",
      icon: <FaBrain />,
      skills: ["Descriptive Statistics", "Probability", "Linear Algebra", "Calculus", "Optimization"]
    },
    {
      title: "Tools & DB",
      icon: <FaDatabase />,
      skills: ["SQL", "PostgreSQL", "Git / GitHub", "Jupyter Notebooks", "Advanced Excel"]
    },
    {
      title: "Programming",
      icon: <FaPython />,
      skills: ["Python", "R", "C++", "Swift", "C"]
    }
  ];

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-card">
              <div className="skill-icon">{category.icon}</div>
              <h3>{category.title}</h3>
              <ul className="skill-list">
                {category.skills.map((skill, i) => (
                  <li key={i}>
                    <FaCode className="bullet-icon" /> {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
