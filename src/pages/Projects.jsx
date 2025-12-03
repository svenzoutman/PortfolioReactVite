import projectData from '../data/projectData';
import ProjectCard from '../components/ProjectCard';

const Projects = () => {
  return (
    <div className="projects">
      <div className="container">
        <h2>Mijn Projecten</h2>
        <ul className="projects-grid">
          {projectData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Projects;
