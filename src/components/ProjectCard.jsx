import React from 'react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  return (
    <li className="project-card">
      <h3>{project.title}</h3>
      <img src={project.image} alt={project.title} className="project-image" />
      <p>{project.description}</p>
      <Link to={project.pageLink} className="project-button button-cta-third">
            Bekijk Project
          </Link>
    </li>
  );
};

export default ProjectCard;
