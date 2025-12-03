import React, { useEffect, useRef } from 'react';
import skillsData from '../data/skillsData';
import "../styles/components/skillsAnimation.scss";
import { setupScrollAnimation } from '../scripts/skillAnimation';

// Frontend Animation Component
export const SkillsFrontendAnimation = () => {
  const frontEndSkills = skillsData.filter((skill) => skill.category === 'front-end');
  const frontEndRef = useRef(null);

  useEffect(() => {
    const setupAnimation = async () => {
      const { startAnimation } = await setupScrollAnimation(frontEndRef);
      startAnimation(frontEndRef);
    };

    setupAnimation();
  }, []);

  return (
      <div className="container frontend">
        <div className="row row-animation">
          <div className="skills-grid-container">
            <ul className="skills-grid-frontend" ref={frontEndRef}>
              {frontEndSkills.map((skill) => (
                <li key={skill.id}>
                  <img src={skill.image} alt={skill.title} className="skills-image" />
                </li>
              ))}
              {frontEndSkills.map((skill) => (
                <li key={`${skill.id}-copy`}>
                  <img src={skill.image} alt={skill.title} className="skills-image" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
  );
};

// Backend Animation Component
export const SkillsBackendAnimation = () => {
  const backEndSkills = skillsData.filter((skill) => skill.category === 'back-end');
  const backEndRef = useRef(null);

  useEffect(() => {
    const setupAnimation = async () => {
      const { startAnimation } = await setupScrollAnimation(backEndRef);
      startAnimation(backEndRef);
    };

    setupAnimation();
  }, []);

  return (
      <div className="container backend">
        <div className="row row-animation">
          <div className="skills-grid-container">
            <ul className="skills-grid-backend" ref={backEndRef}>
              {backEndSkills.map((skill) => (
                <li key={skill.id}>
                  <img src={skill.image} alt={skill.title} className="skills-image" />
                </li>
              ))}
              {backEndSkills.map((skill) => (
                <li key={`${skill.id}-copy`}>
                  <img src={skill.image} alt={skill.title} className="skills-image" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
  );
};

// Design Animation Component
export const SkillsDesignAnimation = () => {
  const designSkills = skillsData.filter((skill) => skill.category === 'design');
  const designRef = useRef(null);

  useEffect(() => {
    const setupAnimation = async () => {
      const { startAnimation } = await setupScrollAnimation(designRef);
      startAnimation(designRef);
    };

    setupAnimation();
  }, []);

  return (
      <div className="container design">
        <div className="row row-animation">
          <div className="skills-grid-container">
            <ul className="skills-grid-design" ref={designRef}>
              {designSkills.map((skill) => (
                <li key={skill.id}>
                  <img src={skill.image} alt={skill.title} className="skills-image" />
                </li>
              ))}
              {designSkills.map((skill) => (
                <li key={`${skill.id}-copy`}>
                  <img src={skill.image} alt={skill.title} className="skills-image" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
  );
};