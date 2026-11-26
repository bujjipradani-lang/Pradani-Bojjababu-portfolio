import { useEffect, useState } from "react";

function TypingEffect() {
  const roles = [
    "Aspiring Full Stack Developer",
    "React.js Developer",
    "Python Programmer",
    "Web Developer"
  ];

  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    const timer = setTimeout(() => {
      if (!deleting) {
        setText(currentRole.substring(0, text.length + 1));

        if (text.length === currentRole.length) {
          setTimeout(() => setDeleting(true), 1000);
        }
      } else {
        setText(currentRole.substring(0, text.length - 1));

        if (text.length === 0) {
          setDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, deleting ? 60 : 100);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  return <h3 className="typing-text">{text}<span>|</span></h3>;
}

export default TypingEffect;