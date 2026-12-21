import AnimatedContent from "./AnimatedContent";
import CardSpotlight from "./CardSpotlight";
import MagneticLink from "./MagneticLink";
import ProjectVideo from "./ProjectVideo";
import ScoreValue from "./ScoreValue";
import ServiceGrid from "./ServiceGrid";
import ShinyText from "./ShinyText";
import SkillTabs from "./SkillTabs";
import StadiumHero from "./StadiumHero";
import Timeline from "./Timeline";
import {
  GITHUB_USERNAME, LINKEDIN, EMAIL, recommendations, services,
  experience, achievements, certifications, skillGroups, caseStudies, getProjectPreview,
} from "./data";

const github = GITHUB_USERNAME ? `https://github.com/${GITHUB_USERNAME}` : null;

const inquirySubject = "Project inquiry";
const inquiryBody = "Hi Anmol,\n\nWhat I want to build:\n\nWhere I could use help:\n\nMy rough timeline:\n";
const inquiryLink = `mailto:${EMAIL}?subject=${encodeURIComponent(inquirySubject)}&body=${encodeURIComponent(inquiryBody)}`;

const navigation = [
  ["Work", "#work"],
  ["Services", "#services"],
  ["Skills", "#squad"],
  ["Experience", "#career"],
];

function SectionHeading({ id, children, action }) {
  return (
    <div className="section-heading">
      <h2 id={id}>{children}</h2>
      {action}
    </div>
  );
}

function ExternalLink({ href, children }) {
  return <a className="text-link" href={href} target="_blank" rel="noreferrer">{children} <span aria-hidden="true">↗</span></a>;
}

function CaseStudy({ study }) {
  const { title, context, problem, contribution, result, tags, metrics, repository, testimonial, previewKey, accent } = study;
  const video = getProjectPreview(previewKey);
  const source = repository && github ? `${github}/${repository}` : null;
  const hasRecommendation = testimonial && recommendations.some(({ name }) => name === testimonial.name);

  return (
    <AnimatedContent className="case-study" data-accent={accent}>
      <div className="case-study-main">
        <p className="eyebrow">{context}</p>
        <h3>{title}</h3>
        <dl className="case-details">
          <div><dt>The problem</dt><dd>{problem}</dd></div>
          <div><dt>What I built</dt><dd>{contribution}</dd></div>
        </dl>
        <ul className="tags" aria-label="Technologies">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
        {(video || source) && (
          <div className="project-links">
            {video && <ProjectVideo name={title} video={video} />}
            {source && <ExternalLink href={source}>Source code</ExternalLink>}
          </div>
        )}
      </div>
      <div className="case-outcome">
        <h4 className="eyebrow">Result</h4>
        {result && <p className="case-result">{result}</p>}
        {metrics && (
          <dl className="case-metrics">
            {metrics.map(({ value, label }) => (
              <div className="metric" key={label}><dt>{label}</dt><ScoreValue value={value} suffix="%" /></div>
            ))}
          </dl>
        )}
        {hasRecommendation && (
          <figure className="case-testimonial">
            <blockquote>“{testimonial.excerpt}”</blockquote>
            <figcaption>
              <strong>{testimonial.name}</strong>
              <a className="text-link" href="#recs">Read the full recommendation <span aria-hidden="true">↓</span></a>
            </figcaption>
          </figure>
        )}
      </div>
    </AnimatedContent>
  );
}

export default function Home({ projects, fromGithub }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="wrap header-inner">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true"><i /></span>
            <span>Anmol Thakur</span>
          </a>
          <nav aria-label="Main navigation">
            {navigation.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
          </nav>
          <a className="button button-outline header-contact" href="#contact">Discuss your project <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <main id="main">
        <StadiumHero>
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-role">AI &amp; full-stack engineer</p>
              <h1 id="hero-title">Anmol <ShinyText>Thakur</ShinyText></h1>
              <p className="hero-description">
                I build AI assistants that answer from your documents and ship them as web or mobile apps.
              </p>
              <div className="actions">
                <MagneticLink href="#contact">Discuss your project</MagneticLink>
                <a className="button button-outline" href="#work">See what I’ve built <span aria-hidden="true">↓</span></a>
              </div>
            </div>
            <div className="hero-meta">
              <span className="availability">Available for freelance</span>
              <span>Mumbai, India</span>
            </div>
          </div>
        </StadiumHero>

        <section className="section wrap" id="work" aria-labelledby="work-title">
          <SectionHeading id="work-title">Selected work</SectionHeading>
          <div className="case-study-list">
            {caseStudies.map((study) => <CaseStudy key={study.previewKey} study={study} />)}
          </div>
          <div className="actions work-actions">
            <a className="button button-primary" href={inquiryLink}>Discuss your project <span aria-hidden="true">↗</span></a>
            <a className="text-link" href="#more-work">Explore more projects <span aria-hidden="true">↓</span></a>
          </div>
        </section>

        <section className="section section-band" id="services" aria-labelledby="services-title">
          <div className="wrap">
            <SectionHeading id="services-title">How I can help</SectionHeading>
            <ServiceGrid services={services} />
          </div>
        </section>

        <section className="section wrap" id="more-work" aria-labelledby="more-work-title">
          <SectionHeading id="more-work-title" action={github && <ExternalLink href={github}>GitHub profile</ExternalLink>}>
            {fromGithub ? "More on GitHub" : "More work"}
          </SectionHeading>
          <div className="project-grid">
            {projects.map((project) => (
              <CardSpotlight key={project.url || project.name}>
                <h3>{project.name}</h3>
                <p>{project.blurb}</p>
                {project.tags.length > 0 && (
                  <ul className="tags" aria-label="Technologies">
                    {[...new Set(project.tags)].map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                )}
                {(project.url || project.live || project.video) && (
                  <div className="project-links">
                    {project.video && <ProjectVideo name={project.name} video={project.video} />}
                    {project.url && <ExternalLink href={project.url}>Source code</ExternalLink>}
                    {project.live && <ExternalLink href={project.live}>Live site</ExternalLink>}
                    {project.stars > 0 && <span>{project.stars} GitHub {project.stars === 1 ? "star" : "stars"}</span>}
                  </div>
                )}
              </CardSpotlight>
            ))}
          </div>
        </section>

        <section className="section wrap split" id="squad" aria-labelledby="skills-title">
          <h2 id="skills-title">Technical skills</h2>
          <SkillTabs groups={skillGroups} />
        </section>

        <section className="section section-band" id="career" aria-labelledby="career-title">
          <div className="wrap split">
            <h2 id="career-title" className="career-title">Experience</h2>
            <Timeline>
              {experience.map(({ role, org, when, points }) => (
                <li className="career-entry" key={`${org}-${role}`}>
                  <p className="eyebrow career-date">{when}</p>
                  <h3>{role}</h3>
                  <p className="career-org">{org}</p>
                  <ul>{points.map((point) => <li key={point}>{point}</li>)}</ul>
                </li>
              ))}
            </Timeline>
          </div>
        </section>

        {recommendations.length > 0 && (
          <section className="section wrap split" id="recs" aria-labelledby="recommendations-title">
            <h2 id="recommendations-title">Recommendations</h2>
            <div className="recommendations">
              {recommendations.map(({ name, role, date, url, quote }) => (
                <figure className="recommendation" key={name}>
                  <blockquote>{quote.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</blockquote>
                  <figcaption>
                    {url ? <ExternalLink href={url}>{name}</ExternalLink> : <strong>{name}</strong>}
                    <span>{role}{date && ` · ${date}`}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="section section-band" id="achievements" aria-labelledby="achievements-title">
          <div className="wrap split">
            <h2 id="achievements-title">Achievements</h2>
            <div>
              <ul className="achievement-list">
                {achievements.map(({ t, d, gold }) => <li key={t}><span>{t}</span><strong className={gold ? "winner" : ""}>{d}</strong></li>)}
              </ul>
              <h3 className="certification-heading">Certifications</h3>
              <ul className="tags">{certifications.map((name) => <li key={name}>{name}</li>)}</ul>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="wrap">
            <div className="contact-panel">
              <h2 id="contact-title">Let’s talk about your project.</h2>
              <p>Tell me what you want to build, where you could use help, and when you’d like to launch.</p>
              <a className="button button-primary" href={inquiryLink}>Email me about your project <span aria-hidden="true">↗</span></a>
              <div className="actions">
                <a className="text-link" href={inquiryLink}>{EMAIL}</a>
                <ExternalLink href={LINKEDIN}>LinkedIn</ExternalLink>
                {github && <ExternalLink href={github}>GitHub</ExternalLink>}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} Anmol Thakur</span>
          <div><a href="#recs" hidden={recommendations.length === 0}>Recommendations</a><a href="#achievements">Achievements</a><a href="#top">Back to top ↑</a></div>
        </div>
      </footer>
    </>
  );
}
