
import "./App.css";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Footer from "./components/Footer";
import ResumeManager from "./components/ResumeManager";

function App() {
  return (
    <div>
      <nav className="navbar">
        <h2>BOJJABABU</h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#resume">Resume</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section className="home" id="home">
        <div className="code-backdrop" aria-hidden="true">
          <pre className="code-snippet code-snippet-left">{`const developer = {
  name: "Pradani",
  passion: ["web", "python"],
  build: () => createSomething()
};`}</pre>
          <pre className="code-snippet code-snippet-right">{`<main>
  <Learn />
  <Build />
  <Repeat />
</main>`}</pre>
          <span className="code-float code-float-one">{"{ }"}</span>
          <span className="code-float code-float-two">{"</>"}</span>
          <span className="code-float code-float-three">01&nbsp; 10&nbsp; 01</span>
          <span className="code-float code-float-four">npm run build</span>
          <div className="matrix-stream matrix-stream-one">0<br />1<br />1<br />0<br />1<br />0<br />0</div>
          <div className="matrix-stream matrix-stream-two">1<br />0<br />0<br />1<br />0<br />1<br />1</div>
        </div>
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-tag">
              Aspiring developer · Always learning
            </span>

            <h1>
              PRADANI <span>BOJJABABU</span>
            </h1>

            <h2 className="hero-role">
              Aspiring Full Stack Developer <span>|</span> Python Programmer <span>|</span> Web Developer
            </h2>

            <p>
              Passionate about technology, programming, and building creative digital solutions. Continuously learning and developing modern web applications.
            </p>

            <div className="home-buttons">
              <a href="/Pradani_Bojjababu_Resume_Edited.pdf" download="Pradani_Bojjababu_Resume.pdf">
                Download Resume
              </a>
              <a href="#projects">View My Projects</a>
            </div>

            <div className="hero-social">
              <a href="https://github.com/bujjipradani-lang"
                 target="_blank" rel="noreferrer">
                GitHub
              </a>

              <a href="https://www.linkedin.com/in/bujji-prani-6a5762446"
                 target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>
          </div>

          <div className="hero-image">
            <div className="hero-glow"></div>
            <img
              src="/profile.jpg"
              alt="Pradani Bojjababu"
            />
            <div className="hero-image-label">
              <span>Developer</span>
              <p>Creative · Passionate · Learner</p>
            </div>
          </div>
        </div>
      </section>

      <About />
      <Skills />
      <Education />
      <Projects />
      <section id="resume">
        <h2>My Resume</h2>
        <p className="resume-description">
          View my professional profile, skills, education and project experience.
        </p>
        <ResumeManager />
      </section>
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
