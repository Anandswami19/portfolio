import Link from "next/link";
import { highlights, skills } from "@/data/portfolio";

export default function Home() {
  return (
    <main>
      <section className="hero wrapper">
        <p className="kicker">BACKEND DEVELOPER • NODE.JS • LARAVEL</p>
        <h1>
          Backend developer site with strong storytelling, clean navigation, and <span>real project depth</span>.
        </h1>
        <p className="intro">
          This is a modern multi-page website designed to be attractive, easy to browse, and clear for
          recruiters or clients. It highlights backend engineering impact, not just visual sections.
        </p>

        <div className="hero-actions">
          <Link href="/projects" className="btn btn-primary">
            View Projects
          </Link>
          <Link href="/about" className="btn btn-secondary">
            About Experience
          </Link>
          <a
            href="/Anand_Swami_BackendDeveloper_Resume.pdf"
            className="btn btn-secondary"
            download="Anand_Swami_BackendDeveloper_Resume.pdf"
          >
            Download Resume
          </a>
        </div>

        <div className="stats-grid">
          {highlights.map((item) => (
            <article className="stat-card" key={item.label}>
              <p>{item.label}</p>
              <h3>{item.value}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="wrapper panel">
        <div className="section-head">
          <h2>Core Skills</h2>
          <Link href="/about" className="text-link">
            Full profile
          </Link>
        </div>

        <div className="skills-grid">
          {skills.slice(0, 8).map((skill) => (
            <span key={skill} className="skill-card">
              {skill}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}
