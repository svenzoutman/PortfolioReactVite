const About = () => {
  return (
    <div className="about">
      <div className="container">
        <div className="hero-section">
          <h1 className="hero-title">About Me</h1>
          <p className="hero-subtitle">A passionate developer and lifelong learner.</p>
          <img src="/images/aboutfoto.webp" alt="Foto van mij" className="hero-image" />
        </div>

        <div className="content-section">
          <div className="about-section">
            <p>
              Ik ben Sven Zoutman en ik studeer CMD aan de Hogeschool van Amsterdam. Mijn voorkeur ligt bij development. Mijn intresses buiten coderen zijn voetbal, muziek, gamen en met vrienden afspreken.
            </p>
          </div>

          <div className="skills-section">
            <h2>My Skills</h2>
            <ul className="skills-list">
              <li>HTML</li>
              <li>CSS/SCSS</li>
              <li>Javascript</li>
              <li>React</li>
              <li>UI/UX Design</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
