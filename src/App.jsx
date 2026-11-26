
import "./App.css";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import TypingEffect from "./TypingEffect";
import Education from "./components/Education";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>BOJJABABU</h2>

        <ul>
  <li><a href="#home">Home</a></li>
  <li><a href="#about">About</a></li>
  <li><a href="#skills">Skills</a></li>
  <li><a href="#education">Education</a></li>
  <li><a href="#projects">Projects</a></li>
  <li><a href="#contact">Contact</a></li>
       </ul>
      </nav>

      {/* Home Section */}
      <section className="home" id="home">
        <h1>PRADANI BOJJABABU</h1>

        <h2>Welcome to My Portfolio</h2>
        <TypingEffect />

        <p>
          Aspiring Full Stack Developer
        </p>

        <p>
          I am passionate about Web Development,
          Python and Database Technologies.
          I love learning new technologies and
          building creative projects.
        </p>

        <div className="home-buttons">
          <a href="#projects">View My Projects</a>
          <a href="#contact">Contact Me</a>
        </div>
      </section>

      {/* Other Sections */}
      <About />
      <Skills />
      <Education />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
