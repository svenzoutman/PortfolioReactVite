import React, { useState, useEffect, useRef } from 'react';
import skillsData from '../data/skillsData';
import { setupScrollAnimation } from '../scripts/skillAnimation';
import '../styles/pages/skills.scss';

const Skills = () => {
  const frontEndSkills = skillsData.filter((skill) => skill.category === 'front-end');
  const backEndSkills = skillsData.filter((skill) => skill.category === 'back-end');
  const designSkills = skillsData.filter((skill) => skill.category === 'design');

  // Initialiseer de standaard beschrijvingen voor elke categorie
  const [selectedDescription, setSelectedDescription] = useState({
    frontEnd: frontEndSkills[0]?.description || 'Geen vaardigheden beschikbaar.',
    backEnd: backEndSkills[0]?.description || 'Geen vaardigheden beschikbaar.',
    design: designSkills[0]?.description || 'Geen vaardigheden beschikbaar.',
  });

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

      startAnimation(frontEndRef.current);
      startAnimation(backEndRef.current);
      startAnimation(designRef.current);
    };

    setupAnimation();
  }, []);

  const handleSkillClick = (category, description) => {
    setSelectedDescription((prev) => ({
      ...prev,
      [category]: description,
    }));
  };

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
                <ul>
                  {frontEndSkills.map((skill) => (
                    <li
                      key={skill.id}
                      onClick={() => handleSkillClick('frontEnd', skill.description)}
                    >
                      <p>{skill.title}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-description">
                <p>{selectedDescription.frontEnd}</p>
              </div>
            </div>
          </div>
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
                <ul>
                  {backEndSkills.map((skill) => (
                    <li
                      key={skill.id}
                      onClick={() => handleSkillClick('backEnd', skill.description)}
                    >
                      <p>{skill.title}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-description">
                <p>{selectedDescription.backEnd}</p>
              </div>
            </div>
          </div>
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
                <ul>
                  {designSkills.map((skill) => (
                    <li
                      key={skill.id}
                      onClick={() => handleSkillClick('design', skill.description)}
                    >
                      <p>{skill.title}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-description">
                <p>{selectedDescription.design}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
