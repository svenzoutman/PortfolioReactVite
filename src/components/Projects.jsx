import React from 'react';
import projectData from '../data/projectData';
import ProjectCard from '../components/ProjectCard';
import { useNavigate } from 'react-router-dom';

const Projects = () => {
  const navigate = useNavigate();

  return (
    <div className="projects">
      <div className="container">
        <h2>Mijn Projecten</h2>
        <ul className="projects-grid">
          {projectData.slice(0, 4).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
        <div className="button">
          <button className="button-cta-secondary" onClick={() => navigate('/projects')}>
            Bekijk Alle Projecten
          </button>
        </div>
      </div>
    </div>
  );
};

export default Projects;
