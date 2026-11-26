
function Education() {
  const education = [
    {
      degree: "Post Graduation (PG)",
      level: "Postgraduate"
    },
     {
      degree: "Diploma in Education (D.Ed)",
      level: "Diploma"
    },
    {
      degree: "Bachelor of Arts (BA)",
      level: "Graduate"
    },
   
  ];

  return (
    <section id="education">
      <h2>My Education</h2>

      <div className="education-list">
        {education.map((item, index) => (
          <div className="education-card" key={index}>
            <h3>{item.degree}</h3>
            <p>{item.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
