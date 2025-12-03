import React, { useState, useRef } from "react";
import createMatrixEffect from "../scripts/matrixEffect";
import { useNavigate } from 'react-router-dom';
import "../styles/components/hackingBanner.scss";

const HackingBanner = () => {
  const [matrixActive, setMatrixActive] = useState(false);
  const intervalRef = useRef(null); // Gebruik een ref om de interval-ID op te slaan
  const navigate = useNavigate();

  const handleToggleMatrix = async () => {
    const matrixContainer = document.getElementById("matrix");

    if (!matrixActive) {
      // Start de animatie
      matrixContainer.innerHTML = ""; // Maak de matrix leeg voordat hij begint
      const intervalId = await createMatrixEffect("matrix", 1000); // Start de matrixanimatie
      intervalRef.current = intervalId; // Bewaar de interval-ID
      setMatrixActive(true);
    } else {
      // Stop de animatie
      clearInterval(intervalRef.current); // Verwijder de interval
      intervalRef.current = null; // Reset de interval-ID
      matrixContainer.innerHTML = ""; // Maak de matrix leeg
      setMatrixActive(false);
    }
  };

  return (
    <div className="section-hero">
      <div id="matrix" className={`matrix ${matrixActive ? "active" : ""}`}></div>
      <div className="container banner">
        <div className="row">
          <div className="col-content banner-content">
            <button onClick={handleToggleMatrix} className="toggle-button">
              {matrixActive ? "Stop" : "Start"}
            </button>
            <p className="banner-subtitle">Sven Zoutman</p>
            <h1 className="banner-title">Portfolio</h1>
            <p className="banner-description">Student Communicatie, Multimedia & Design aan de Hogeschool van Amsterdam</p>
            <button className="button-cta-secondary" onClick={() => navigate('/projects')}>Projects</button>
          </div>
          <div className="col-image banner-image">
            <img src="images/fotobannerhome.svg" alt="Banner" className="animated-image"/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HackingBanner;
