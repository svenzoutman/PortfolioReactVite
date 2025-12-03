import React, { useEffect, useRef } from 'react';
import skillsData from '../data/skillsData';
import { setupScrollAnimation } from '../scripts/skillAnimation';
import { SkillsFrontendAnimation, SkillsBackendAnimation, SkillsDesignAnimation } from '../components/SkillsAnimation.jsx';

const Skills = () => {
  const frontEndSkills = skillsData.filter((skill) => skill.category === 'front-end');
  const backEndSkills = skillsData.filter((skill) => skill.category === 'back-end');
  const designSkills = skillsData.filter((skill) => skill.category === 'design');

  const frontEndRef = useRef(null);
  const backEndRef = useRef(null);
  const designRef = useRef(null);

  useEffect(() => {
    const setupAnimation = async () => {
      const { startAnimation } = await setupScrollAnimation(
        frontEndRef,
        backEndRef,
        designRef
      );

      startAnimation(frontEndRef);
      startAnimation(backEndRef);
      startAnimation(designRef);
    };

    setupAnimation();
  }, []);

  return (
    <div className="section-skills">
      <div className="container">
        <div className="col-title">
          <h2>Mijn Skills</h2>
        </div>
      </div>

      {/* Front End Skills */}
      <div className="section-frontend">
        <div className="container frontend">
          <div className="row row-title">
            <div className="col-title col-12">
              <h3>Front End</h3>
            </div>
          </div>

          <div className="row row-content">
            <div className="col-12">
              <div className="col-content">
                <ul ref={frontEndRef}>
                  {frontEndSkills.map((skill) => (
                    <li key={skill.id}>
                      <p>{skill.title}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-image">
                <img
                  src="/images/frontendimage.svg"
                  alt="Frontend image"
                  className="animated-image"
                />
              </div>
            </div>
          </div>

          <SkillsFrontendAnimation />
        </div>
      </div>

      {/* Back End Skills */}
      <div className="section-backend">
        <div className="container backend">
          <div className="row row-title">
            <div className="col-title col-12">
              <h3>Back End</h3>
            </div>
          </div>

          <div className="row row-content">
            <div className="col-12">
              <div className="col-content">
                <ul ref={backEndRef}>
                  {backEndSkills.map((skill) => (
                    <li key={skill.id}>
                      <p>{skill.title}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-image">
                <img
                  src="/images/backendimage.svg"
                  alt="Backend image"
                  className="animated-image"
                />
              </div>
            </div>
          </div>

          <SkillsBackendAnimation />
        </div>
      </div>

      {/* Design Skills */}
      <div className="section-design">
        <div className="container design">
          <div className="row row-title">
            <div className="col-title col-12">
              <h3>Design</h3>
            </div>
          </div>

          <div className="row row-content">
            <div className="col-12">
              <div className="col-content">
                <ul ref={designRef}>
                  {designSkills.map((skill) => (
                    <li key={skill.id}>
                      <p>{skill.title}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-image">
                <img
                  src="/images/designimage.svg"
                  alt="Design image"
                  className="animated-image"
                />
              </div>
            </div>
          </div>

          <SkillsDesignAnimation />
        </div>
      </div>
    </div>
  );
};

export default Skills;
