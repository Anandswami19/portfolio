import { contact } from "@/data/portfolio";

export default function ContactPage() {
  return (
    <main>
      <section className="wrapper panel page-top">
        <p className="kicker">CONTACT</p>
        <h1>Let&apos;s build reliable backend systems together.</h1>
        <p className="intro">
          Open to backend development roles and project collaborations focused on API architecture and scalable
          products.
        </p>
      </section>

      <section className="wrapper panel contact-panel">
        <h2>Reach Out</h2>
        <div className="contact-grid">
          <a href={`mailto:${contact.email}`} className="contact-card">
            <p>Email</p>
            <h3>{contact.email}</h3>
          </a>

          <a href={`tel:${contact.phone}`} className="contact-card">
            <p>Phone</p>
            <h3>{contact.phone}</h3>
          </a>

          <a href={contact.linkedin} target="_blank" rel="noreferrer" className="contact-card">
            <p>LinkedIn</p>
            <h3>View Profile</h3>
          </a>

          <div className="contact-card static-card">
            <p>Location</p>
            <h3>{contact.location}</h3>
          </div>
        </div>
      </section>
    </main>
  );
}
