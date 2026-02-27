import { experiences, skills } from "@/data/portfolio";

export default function AboutPage() {
  return (
    <main>
      <section className="wrapper panel page-top">
        <p className="kicker">ABOUT</p>
        <h1>
          Backend engineer focused on reliability, performance, and maintainable architecture.
        </h1>
        <p className="intro">
          3.6+ years of experience designing and delivering APIs, payment integrations, auth systems, and backend
          workflows across production platforms.
        </p>
      </section>

      <section className="wrapper panel">
        <h2>Professional Experience</h2>
        <div className="experience-grid">
          {experiences.map((exp) => (
            <article className="experience-card" key={`${exp.company}-${exp.period}`}>
              <h3>{exp.role}</h3>
              <p className="muted">
                {exp.company} • {exp.location}
              </p>
              <p className="period">{exp.period}</p>
              <ul>
                {exp.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="wrapper panel">
        <h2>Technical Stack</h2>
        <div className="skills-grid">
          {skills.map((skill) => (
            <span key={skill} className="skill-card">
              {skill}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
