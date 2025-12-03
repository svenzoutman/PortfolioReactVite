import HackingBanner from "../components/HackingBanner.jsx";
import Skills from '../components/Skills.jsx';
import Projects from '../components/Projects.jsx';
// import '../styles/components/skillsHome.scss';
import '../styles/main.scss';

const Home = () => {
  return (
    <div>
        <header>
          <HackingBanner />
        </header>

        <div>
          <Skills />
        </div>

        <div>
          <Projects />
        </div>
    </div>
  );
}

export default Home;