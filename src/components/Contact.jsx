
function Contact() {
  return (
    <section id="contact">
      <h2>Let's Connect</h2>

      <p className="contact-description">
        Feel free to contact me for opportunities,
        collaborations and discussions.
      </p>

      <div className="contact-links">

        <a href="mailto:bujjipradani@gmail.com"
           className="contact-btn">
          📧 Email Me
        </a>

        <a
          href="https://github.com/bujjipradani-lang"
          target="_blank"
          rel="noreferrer"
          className="contact-btn"
        >
          💻 GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/bujji-prani-6a5762446"
          target="_blank"
          rel="noreferrer"
          className="contact-btn"
        >
          🔗 LinkedIn
        </a>

        <a
          href="https://www.naukri.com/mnjuser/profile?id=&altresid"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn naukri-btn"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="3" y="7" width="18" height="14" rx="2" />
            <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3 12h18M9 15v3m0-3 3 3m0-3v3" />
          </svg>
          Naukri Profile
        </a>

        <a
          href="https://share.google/V1XPYbq8zvsh0whPu"
          target="_blank"
          rel="noreferrer"
          className="contact-btn"
        >
          🌐 My Project
        </a>

      </div>

    </section>
  );
}

export default Contact;
