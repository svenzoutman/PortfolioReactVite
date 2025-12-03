import React from 'react';
import { Link } from 'react-router-dom';
import "../styles/components/footer.scss";

const Footer = () => {
  return (
    <div className="footer">
        <div className="container">
            <div className="row main-footer">
                <div className="col logo">
                    <a class="logo" href="#" title="Home">
                        <img src="images/logos/logoportfolionew.svg" class="site-logo"/>
                    </a>
                </div>

                <div className="col menu">
                    <h4>Menu</h4>

                    <ul>
                        <li>
                            <Link to="/skills">Skills</Link>
                        </li>
                        <li>
                            <Link to="/projects">Projects</Link>
                        </li>
                        <li>
                            <Link to="/certificates">Certificates</Link>
                        </li>
                        <li>
                            <Link to="/contact">Contact</Link>
                        </li>
                    </ul>
                </div>

                <div className="col projecten">
                    <h4>Mijn Projecten</h4>

                    <ul>
                        <li>
                            <Link to="/projects">Projects</Link>
                        </li>
                        <li>
                            <Link to="/projects/1">Served With Passion</Link>
                        </li>
                        <li>
                            <Link to="/projects/2">Theater de Verbeelding</Link>
                        </li>
                        <li>
                            <Link to="/projects/3">The Old Bones</Link>
                        </li>
                    </ul>
                </div>

                <div className="col contact">
                    <h4>Contact</h4>

                    <ul>
                        <li>
                            <a href="mailto: sven.zoutman@hva.nl">sven.zoutman@hva.nl</a>
                        </li>

                        <li>
                            <a href="tel:+31639028801">+31 6 39 02 88 01</a>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="row sub-footer">
                <div className="col legal-links">
                    <p class="legal-link">© Portfolio Sven Zoutman 2024</p>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Footer;