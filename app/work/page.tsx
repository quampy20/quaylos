import { projects } from "../projects";

const Arrow = () => <span aria-hidden="true">↗</span>;

export const metadata = {
  title: "Selected Work — Quaylos",
  description: "Explore websites designed and built by Quaylos.",
};

export default function WorkPage() {
  return (
    <main className="work-index" id="top">
      <header className="floating-header detail-header">
        <a className="wordmark" href="/" aria-label="Quaylos home">Quaylos<span>®</span></a>
        <nav aria-label="Primary navigation">
          <a href="/work">Work</a>
          <a href="/#services">Services</a>
          <a href="/#contact">Contact</a>
        </nav>
        <a className="nav-button" href="/#contact">Start a project <Arrow /></a>
      </header>

      <section className="work-index-hero">
        <p className="eyebrow">Complete portfolio · 2026</p>
        <h1>Selected work,<br /><em>shown as it lives.</em></h1>
        <p>Real captures from live websites designed around each business, audience, and idea.</p>
      </section>

      <section className="work-index-grid" aria-label="Quaylos projects">
        {projects.map((project) => (
          <article className="featured-project" key={project.slug}>
            <a className="featured-image" href={`/work/${project.slug}`} aria-label={`Read the ${project.name} project story`}>
              <img src={project.image} alt={`Real screenshot of the ${project.name} home page`} />
            </a>
            <div className="featured-copy">
              <p>{project.category}</p>
              <h2><a href={`/work/${project.slug}`}>{project.name}</a></h2>
              <div>
                <p>{project.summary}</p>
                <a className="featured-link" href={`/work/${project.slug}`}>View project <Arrow /></a>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="detail-cta">
        <p className="eyebrow">Have something in mind?</p>
        <h2>Let’s make it look<br /><em>as good as it deserves.</em></h2>
        <a className="primary-button" href="/#contact">Start a project <Arrow /></a>
      </section>
    </main>
  );
}
