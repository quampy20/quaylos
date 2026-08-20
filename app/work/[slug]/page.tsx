import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "../../projects";

const Arrow = () => <span aria-hidden="true">↗</span>;

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const image = `https://quaylos.com${project.image}`;
  return {
    title: `${project.name} Project | Quaylos`,
    description: project.summary,
    openGraph: { title: `${project.name} Project | Quaylos`, description: project.summary, type: "article", url: `https://quaylos.com/work/${project.slug}`, images: [{ url: image, alt: `Real screenshot of the ${project.name} website` }] },
    twitter: { card: "summary_large_image", title: `${project.name} Project | Quaylos`, description: project.summary, images: [image] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  if (projectIndex === -1) notFound();
  const project = projects[projectIndex];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <main className="project-page">
      <header className="floating-header detail-header">
        <a className="wordmark" href="/" aria-label="Quaylos home">Quaylos<span>®</span></a>
        <nav aria-label="Project navigation"><a href="/#work">All work</a><a href="/#services">Services</a><a href="/#contact">Contact</a></nav>
        <a className="nav-button" href={project.url} target="_blank" rel="noreferrer">Visit live site <Arrow /></a>
      </header>

      <section className="project-hero">
        <a className="back-link" href="/#work">← Back to selected work</a>
        <div className="project-title-row">
          <div><p className="eyebrow">{project.category} · {project.year}</p><h1>{project.name}</h1></div>
          <p>{project.summary}</p>
        </div>
        <div className={`detail-visual ${project.gradient}`}>
          <div className="browser-line"><span>{project.url.replace("https://", "")}</span><b>Real live-site capture</b></div>
          <div className="detail-screen"><img src={project.image} alt={`Real screenshot of the ${project.name} home page`} /></div>
        </div>
      </section>

      <section className="project-story">
        <div className="story-heading"><p className="eyebrow">The project</p><h2>From business need<br />to digital presence.</h2></div>
        <div className="story-grid">
          <article><span>01</span><h3>The challenge</h3><p>{project.challenge}</p></article>
          <article><span>02</span><h3>The approach</h3><p>{project.approach}</p></article>
          <article><span>03</span><h3>The outcome</h3><p>{project.result}</p></article>
        </div>
        <div className="service-tags"><p>Services</p><div>{project.services.map((service) => <span key={service}>{service}</span>)}</div></div>
      </section>

      <section className="project-next">
        <p className="eyebrow">Next project</p>
        <a href={`/work/${nextProject.slug}`}><span>{nextProject.category}</span><h2>{nextProject.name}</h2><b>View project <Arrow /></b></a>
      </section>

      <section className="detail-cta">
        <p className="eyebrow">Have a project in mind?</p>
        <h2>Let’s give it a presence<br /><em>people remember.</em></h2>
        <a className="primary-button" href="/#contact">Start a project <Arrow /></a>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="/">Quaylos<span>®</span></a>
        <p>Web strategy, design, and development for growing businesses.</p>
        <nav aria-label="Footer navigation"><a href="/#work">Work</a><a href="/#services">Services</a><a href="/#contact">Contact</a></nav>
        <small>© 2026 Quaylos</small>
      </footer>
    </main>
  );
}
