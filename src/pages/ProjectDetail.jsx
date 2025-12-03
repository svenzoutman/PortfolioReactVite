import { useParams } from 'react-router-dom';
import projectData from '../data/projectData';

const ProjectDetail = () => {
  const { projectId } = useParams(); // Haalt de project-ID uit de URL

  const project = projectData.find((p) => p.id === parseInt(projectId)); // Zoek het project met de ID

  if (!project) {
    return <p>Project niet gevonden.</p>;
  }

  return (
    <div className="project-detail">
      <section className="project-detail-banner">
        <div className="container banner">
          <div className="row-title">
            <div className="col-12">
              <h2 className="project-title">{project.title}</h2>
              {project.projectUrl && (
                <a 
                  className="project-link btn btn-primary button-cta-primary" 
                  href={project.projectUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Bekijk het project online
                </a>
              )}
            </div>
          </div>
          
          <div className="row-image justify-content-center">
            <div className="col-12">
              <img 
                className="img-fluid project-image" 
                src={project.image} 
                alt={project.title}
              />
            </div>
          </div>
        </div>
      </section>
      
      <section className="project-detail-information">
        <div className="container">
          <div className="row-description">
            <div className="col-description">
              <p className="project-description">{project.detailedDescription}</p>
            </div>

            <div className="col-technologies">
              <ul className="project-technologies-list">
                {project.technologies.map((tech, index) => (
                  <li key={index} className="project-technology-item">{tech}</li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="row-button">
            <div className="col-12 text-center">
              <a 
                className="project-link button-cta-secondary" 
                href={project.projectUrl} 
                target="_blank" 
                rel="noopener noreferrer"
              >
                Bekijk het project online
              </a>
            </div>
          </div>

          <div className="row-list-images">
            <div className="col">
              <div className="subtitle">
                <h4 className="project-images-title">Afbeeldingen</h4>
              </div>

              <ul className="project-images-list">
                {project.images.map((image, index) => (
                  <li key={index} className="project-images-item">
                    <img src={image} alt={`Project image ${index + 1}`} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {project.videos && project.videos.length > 0 && (
            <div className="row-list-videos">
              <div className="col">
                <div className="subtitle">
                  <h4 className="project-videos-title">Video's</h4>
                </div>

                <ul className="project-videos-list">
                  {project.videos.map((video, index) => (
                    <li key={index} className="project-videos-item">
                      <video 
                        className="project-video"
                        controls
                        src={video}
                        alt={`Project video ${index + 1}`}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
