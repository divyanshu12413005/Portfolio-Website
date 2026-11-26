import { useReveal } from "../hooks/useReveal.js";

const education = [
  {
    degree: "B.Tech, Computer Science and Engineering",
    institution: "Indian Institute of Information Technology, Sonepat",
    detail: "Data Science and Analytics",
    period: "2024–2028",
    result: "CGPA: 8.06 / 10",
  },
  {
    degree: "Class XII · CBSE",
    institution: "Gyan Peethika School, Ballia",
    detail: "",
    period: "2023",
    result: "77.60%",
  },
  {
    degree: "Class X · CBSE",
    institution: "Green Lawns Public School, Ballia",
    detail: "",
    period: "2021",
    result: "91.40%",
  },
];

export default function Education() {
  const reveal = useReveal();
  return (
    <section className={`section-shell education-section ${reveal.className}`} id="education" ref={reveal.ref} aria-labelledby="education-title">
      <header className="section-heading">
        <p className="section-kicker">Education</p>
        <h2 id="education-title">Academic background</h2>
      </header>
      <div className="education-grid">
        {education.map((item) => (
          <article className="education-card" key={item.degree}>
            <p className="education-period">{item.period}</p>
            <h3>{item.degree}</h3>
            <p className="education-institution">{item.institution}</p>
            {item.detail && <p className="education-detail">{item.detail}</p>}
            <p className="education-result">{item.result}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
