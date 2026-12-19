import { useCallback, useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Introduction from './components/Introduction';
import Experience from './components/Experience';
import Projects from './components/Projects';
import JobMatch from './components/JobMatch';
import Skills from './components/Skills';
import Strengths from './components/Strengths';
import Education from './components/Education';
import Community from './components/Community';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectDetails from './components/ProjectDetails';

function App() {
  // The project shown in the dialog, or null when it's closed
  const [project, setProject] = useState(null);
  const closeProject = useCallback(() => setProject(null), []);

  return (
    <>
      <Navbar />
      <main>
        <Introduction />
        <Experience />
        <Education />
        <Projects onOpen={setProject} />
        <JobMatch onOpenProject={setProject} />
        <Skills onOpenProject={setProject} />
        <Strengths onOpenProject={setProject} />
        <Community />
        <Contact />
      </main>
      <Footer />
      {project && <ProjectDetails project={project} onClose={closeProject} />}
    </>
  );
}

export default App;
