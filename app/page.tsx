import Link from "next/link";
import ContributionsCalendar from "./contributions-calendar";
import FloatingCode from "./floating-code";
import ProjectShowcase from "./project-showcase";
import SiteFooter from "./site-footer";
import SiteHeader from "./site-header";
import TourSection from "./tour-section";

const skills = [
  { title: "Development", items: "HTML & CSS, JavaScript, PHP, Next.js fundamentals" },
  { title: "Networking", items: "TCP/IP, LANs & VLANs, routing & switching, Cisco Packet Tracer" },
  { title: "Databases", items: "MySQL / MariaDB, database design, CRUD operations, triggers" },
  { title: "Tools & systems", items: "VS Code, Git & GitHub, XAMPP, Windows troubleshooting" },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content">
        <section className="hero section-wrap" id="home" aria-labelledby="home-title">
          <div className="hero-copy">
            <p className="section-kicker">THIRD-YEAR INFORMATION TECHNOLOGY STUDENT</p>
            <h1 id="home-title">Justin<br />Bucod<span className="name-period">.</span></h1>
            <p className="hero-lede">I build web and mobile projects while learning about the networks and databases that make technology work.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work</a>
              <Link className="button button-secondary" href="/resume">View resume</Link>
            </div>
          </div>
          <div className="hero-side">
            <FloatingCode />
            <aside className="hero-aside" aria-label="Areas of interest">
              <p className="section-kicker">AREAS OF INTEREST</p>
              <ul><li>Software development</li><li>Networking</li><li>Databases</li></ul>
            </aside>
          </div>
          <a className="scroll-hint" href="#about">More about me</a>
        </section>

        <ProjectShowcase />

        <section className="section-wrap section-block about" id="about" aria-labelledby="about-title">
          <div className="section-heading"><p className="section-kicker">A LITTLE BACKGROUND</p><h2 id="about-title">About me.</h2></div>
          <div className="about-grid">
            <div className="about-copy">
              <p>I’m a third-year Information Technology student interested in how software, networks, and data fit together.</p>
              <p>My projects range from a campus lost-and-found system and a budgeting app to router automation. I enjoy taking ideas from class and working through them in practice.</p>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block skills-section" id="skills" aria-labelledby="skills-title">
          <div className="section-heading heading-row"><div><p className="section-kicker">WHAT I’M LEARNING</p><h2 id="skills-title">Skills &amp; tools.</h2></div><p className="heading-aside">The technologies and concepts I’m using and practicing.</p></div>
          <dl className="skills-list">{skills.map((skill) => <div className="skill-row" key={skill.title}><dt>{skill.title}</dt><dd>{skill.items}</dd></div>)}</dl>
        </section>

        <ContributionsCalendar />
        <TourSection />

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="section-wrap contact-inner">
            <div className="contact-heading"><p className="section-kicker">GET IN TOUCH</p><h2 id="contact-title">Let’s connect.</h2><p>Have a project, collaboration idea, or IT-related opportunity? I’d be glad to hear from you.</p></div>
            <div className="contact-links">
              <a href="mailto:justinbucod3@gmail.com"><span>Email</span><strong>justinbucod3@gmail.com</strong></a>
              <a href="https://wa.me/639626962188" target="_blank" rel="noopener noreferrer"><span>WhatsApp</span><strong>09626962188</strong></a>
              <a href="tel:+639931464527"><span>Phone</span><strong>09931464527</strong></a>
              <a href="https://github.com/JBOOK26" target="_blank" rel="noopener noreferrer"><span>GitHub</span><strong>JBOOK26</strong></a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
