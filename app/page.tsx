import { projects } from "./projects";
import ContactForm from "./contact-form";

const Arrow = () => <span aria-hidden="true">↗</span>;

const packages = [
  { name: "Starter site", price: "$600–$1,200", description: "A focused launch presence for a new or growing business.", features: ["1–3 custom pages", "Mobile-first design", "Contact form", "Basic on-page SEO"] },
  { name: "Business website", price: "$1,500–$3,000", description: "A complete, strategy-led website built to clarify and convert.", features: ["5–7 custom pages", "Custom visual direction", "Contact form + SEO", "Two revision rounds"], featured: true },
  { name: "Website makeover", price: "$1,200–$2,500", description: "A refined rebuild that makes better use of what you already have.", features: ["Full visual refresh", "Existing copy migration", "Responsive rebuild", "Performance cleanup"] },
  { name: "Custom web app", price: "$3,000–$7,000+", description: "Purpose-built digital functionality for a workflow or business idea.", features: ["Booking or commerce", "Member experiences", "Custom workflows", "Scope-based quote"] },
];

export default function Home() {
  const featuredProjects = projects.filter((project) =>
    ["come-glow-with-me", "pebble-flow-rv"].includes(project.slug),
  );

  return (
    <main id="top">
      <section className="hero-shell">
        <div className="ambient ambient-one" />
        <div className="ambient ambient-two" />

        <header className="floating-header">
          <a className="wordmark" href="#top" aria-label="Quaylos home">Quaylos<span>®</span></a>
          <nav aria-label="Primary navigation">
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="nav-button" href="#contact">Start a project <Arrow /></a>
        </header>

        <div className="hero-content">
          <div className="availability"><i /> Now booking select projects</div>
          <div className="studio-orbit" aria-hidden="true">
            <span className="orbit-pill orbit-one">Strategy</span>
            <span className="orbit-pill orbit-two">Design</span>
            <span className="orbit-pill orbit-three">Build</span>
            <div className="q-mark">Q</div>
          </div>
          <p className="hero-kicker">Independent web design studio</p>
          <h1>Websites with agency polish.<br /><em>Without the agency drag.</em></h1>
          <p className="hero-copy">Quaylos turns ambitious business ideas into refined, high-performing websites—through direct collaboration, clear pricing, and a faster path to launch.</p>
          <div className="hero-actions">
            <a className="primary-button" href="#contact">Get a free quote <Arrow /></a>
            <a className="quiet-link" href="#work">Explore selected work <span aria-hidden="true">↓</span></a>
          </div>
        </div>

        <div className="hero-proof" aria-label="Quaylos studio advantages">
          <div><strong>Direct</strong><span>You work with the person building it</span></div>
          <div><strong>Clear</strong><span>Real pricing before the first call</span></div>
          <div><strong>Fast</strong><span>Focused timelines without agency layers</span></div>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <p className="eyebrow">Selected work · 2026</p>
          <h2>Websites built with<br /><em>clarity and purpose.</em></h2>
          <p>A selection of live projects spanning ecommerce, editorial design, and thoughtful digital experiences.</p>
        </div>

        <div className="featured-grid">
          {featuredProjects.map((project) => (
            <article className="featured-project" key={project.slug}>
              <a className="featured-image" href={`/work/${project.slug}`} aria-label={`Read the ${project.name} project story`}>
                <img src={project.image} alt={`Real screenshot of the ${project.name} home page`} />
              </a>
              <div className="featured-copy">
                <p>{project.category}</p>
                <h3><a href={`/work/${project.slug}`}>{project.name}</a></h3>
                <div>
                  <p>{project.summary}</p>
                  <a className="featured-link" href={`/work/${project.slug}`}>View project <Arrow /></a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="work-all"><a className="nav-button" href="/work">View all 3 projects <Arrow /></a></div>
      </section>

      <section className="studio-section" id="services">
        <div className="studio-intro">
          <p className="eyebrow">A leaner studio model</p>
          <h2>Senior-level attention.<br /><em>Zero agency layers.</em></h2>
          <p>Quaylos is built for businesses that care about quality but do not need the overhead, delays, or five-figure starting point of a traditional agency.</p>
        </div>
        <div className="service-list">
          <article><span>01</span><div><h3>Position the idea</h3><p>Clarify the audience, message, structure, and job the website needs to do.</p></div><b>Strategy</b></article>
          <article><span>02</span><div><h3>Give it a point of view</h3><p>Create an original visual direction with typography, color, imagery, and interaction that fit the business.</p></div><b>Design</b></article>
          <article><span>03</span><div><h3>Build it to perform</h3><p>Turn the approved direction into a fast, responsive experience across desktop, tablet, and mobile.</p></div><b>Development</b></article>
          <article><span>04</span><div><h3>Launch it cleanly</h3><p>Test the final experience, connect the essentials, and provide a practical path for future updates.</p></div><b>Launch</b></article>
        </div>
        <div className="human-note">
          <div className="q-mark">Q</div>
          <blockquote>“Smart tools make the process faster. Taste, judgment, communication, and every final decision stay human.”</blockquote>
        </div>
      </section>

      <section className="pricing-section">
        <div className="pricing-heading">
          <p className="eyebrow">Transparent by design</p>
          <h2>Know the range.<br /><em>Before we talk.</em></h2>
          <p>Final cost depends on scope, but these are real working ranges—not numbers hidden behind a sales call.</p>
        </div>
        <div className="package-grid">
          {packages.map((item) => (
            <article className={item.featured ? "package featured" : "package"} key={item.name}>
              {item.featured && <span className="popular">Most requested</span>}
              <h3>{item.name}</h3>
              <strong>{item.price}</strong>
              <p>{item.description}</p>
              <ul>{item.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              <a href="#contact">Ask about this package <Arrow /></a>
            </article>
          ))}
        </div>
        <div className="brand-addons">
          <div><p className="eyebrow">Branding add-ons</p><h3>Need the identity before the website?</h3></div>
          <article><span>Logo only</span><strong>$150–$300</strong></article>
          <article><span>Mini brand kit</span><strong>$350–$600</strong></article>
          <article><span>Full style guide</span><strong>$600–$1,200</strong></article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-intro">
          <p className="eyebrow">Start a project</p>
          <h2>Tell me what<br /><em>you’re building.</em></h2>
          <p>Share the basics and I’ll respond with practical next steps. No sales script and no phone number required.</p>
          <div className="contact-points"><span>Clear scope</span><span>Direct communication</span><span>Fast momentum</span></div>
        </div>
        <ContactForm />
      </section>

      <section className="direction-cta">
        <div className="ambient ambient-three" />
        <p className="eyebrow">Have something in mind?</p>
        <h2>Let’s make it look<br /><em>as good as it deserves.</em></h2>
        <a className="primary-button" href="#contact">Start a project <Arrow /></a>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#top">Quaylos<span>®</span></a>
        <p>Web strategy, design, and development for growing businesses.</p>
        <nav aria-label="Footer navigation"><a href="#work">Work</a><a href="#services">Services</a><a href="#contact">Contact</a></nav>
        <small>© 2026 Quaylos</small>
      </footer>
    </main>
  );
}
