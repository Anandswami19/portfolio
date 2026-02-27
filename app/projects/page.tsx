import Link from "next/link";
import { projects } from "@/data/portfolio";

export default function ProjectsPage() {
  return (
    <main>
      <section className="wrapper panel page-top">
        <p className="kicker">PROJECTS</p>
        <h1>
          Production-focused backend projects with API design, payments, analytics, and scale.
        </h1>
        <p className="intro">
          Real implementations across transport, food-tech, fintech-adjacent rewards, and creator ecosystems.
        </p>
      </section>

      <section className="wrapper panel">
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <h3>{project.title}</h3>
              <p className="stack">{project.stack}</p>
              <p>{project.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="wrapper panel cta">
        <h2>Need backend support for your product?</h2>
        <Link href="/contact" className="btn btn-primary">
          Contact Now
        </Link>
      </section>
    </main>
  );
}
