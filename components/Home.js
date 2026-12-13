import {
  GITHUB_USERNAME, LINKEDIN, EMAIL,
} from "./data";

const github = GITHUB_USERNAME ? `https://github.com/${GITHUB_USERNAME}` : null;

const navigation = [
];

function ExternalLink({ href, children }) {
  return <a className="text-link" href={href} target="_blank" rel="noreferrer">{children} <span aria-hidden="true">↗</span></a>;
}

export default function Home() {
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
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <p className="eyebrow hero-role">AI &amp; full-stack engineer</p>
              <h1 id="hero-title">Anmol <span>Thakur</span></h1>
              <p className="hero-description">
                I build AI assistants that answer from your documents and ship them as web or mobile apps.
              </p>
              <div className="actions">
                <a className="button button-primary" href="#contact">Discuss your project</a>
              </div>
            </div>
            <div className="hero-meta">
              <span className="availability">Available for freelance</span>
              <span>Mumbai, India</span>
            </div>
          </div>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="wrap">
            <div className="contact-panel">
              <h2 id="contact-title">Let’s talk about your project.</h2>
              <p>Tell me what you want to build, where you could use help, and when you’d like to launch.</p>
              <a className="button button-primary" href={'mailto:' + EMAIL}>Email me about your project <span aria-hidden="true">↗</span></a>
              <div className="actions">
                <a className="text-link" href={'mailto:' + EMAIL}>{EMAIL}</a>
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
          <div><a href="#top">Back to top ↑</a></div>
        </div>
      </footer>
    </>
  );
}
