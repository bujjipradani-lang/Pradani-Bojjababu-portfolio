
function Projects() {
  const projects = [
    {
      name: "myreact-file",
      tech: "JavaScript",
      link: "https://github.com/bujjipradani-lang/myreact-file"
    },
    {
      name: "website-uptime-Documentations",
      tech: "Documentation",
      link: "https://github.com/bujjipradani-lang/website-uptime-Documentations"
    },
    {
      name: "web_monitor",
      tech: "JavaScript",
      link: "https://github.com/bujjipradani-lang/web_monitor"
    },
    {
      name: "ARTours_Travels",
      tech: "HTML",
      link: "https://github.com/bujjipradani-lang/ARTours_Travels"
    },
    {
      name: "tribal-Udaan",
      tech: "HTML",
      link: "https://github.com/bujjipradani-lang/tribal-Udaan"
    },
    {
      name: "sample",
      tech: "HTML",
      link: "https://github.com/bujjipradani-lang/sample"
    },
    {
      name: "flowergarden",
      tech: "HTML",
      link: "https://github.com/bujjipradani-lang/flowergarden"
    },
    {
      name: "res_manag_sys",
      tech: "HTML",
      link: "https://github.com/bujjipradani-lang/res_manag_sys"
    }
  ];

  return (
    <section id="projects">
      <h2>My Practice Projects</h2>
      <p>
        Here are my practice projects developed
        while learning web development.
      </p>

      <div className="project-list">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.name}</h3>
            <p>{project.tech}</p>
            <a href={project.link} target="_blank" rel="noreferrer">
              View on GitHub
            </a>
          </div>
        ))}
      </div>

      <a
        href="https://github.com/bujjipradani-lang"
        target="_blank"
        rel="noreferrer"
      >
        View My GitHub Profile
      </a>
    </section>
  );
}

export default Projects;
