import Image from 'next/image';
import { Section } from '@/components/Section';
import { siteData } from '@/data/site';

export default function HomePage() {
  return (
    <main>
      <header className="topbar">
        <div className="container topbar-inner">
          <strong>{siteData.name}</strong>
          <a className="btn btn-small" href={siteData.secondaryCta.href}>
            {siteData.secondaryCta.label}
          </a>
        </div>
      </header>

      <section className="hero">
        <Image src={siteData.heroImage} alt="Salon hero" fill priority className="hero-image" />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="eyebrow">{siteData.tagline}</p>
          <h1>Look great. Feel confident. Book in minutes.</h1>
          <p>
            Local salon and spa services in Coolidge with friendly staff, flexible scheduling,
            and quality results.
          </p>
          <div className="cta-row">
            <a className="btn" href={siteData.primaryCta.href}>
              {siteData.primaryCta.label}
            </a>
            <a className="btn btn-ghost" href={siteData.secondaryCta.href}>
              {siteData.secondaryCta.label}
            </a>
          </div>
        </div>
      </section>

      <Section title="Services" subtitle="Popular services clients book most" id="services">
        <div className="grid cards">
          {siteData.services.map((item) => (
            <article className="card" key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              {item.priceFrom ? <p className="price">From {item.priceFrom}</p> : null}
            </article>
          ))}
        </div>
      </Section>

      <Section title="Gallery" subtitle="Placeholder licensed photos ready to swap">
        <div className="grid gallery">
          {siteData.gallery.map((src, idx) => (
            <div className="gallery-item" key={src}>
              <Image src={src} alt={`Gallery image ${idx + 1}`} fill className="gallery-image" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="FAQ" subtitle="Quick answers before booking">
        <div className="faq-list">
          {siteData.faqs.map((faq) => (
            <details key={faq.q}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section title="Contact" id="contact">
        <div className="contact">
          <p>
            <strong>Phone:</strong> <a href={siteData.secondaryCta.href}>{siteData.phone}</a>
          </p>
          <p>
            <strong>Address:</strong> {siteData.address}
          </p>
          <ul>
            {siteData.hours.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <a className="btn" href={siteData.secondaryCta.href}>
            Call to Book
          </a>
        </div>
      </Section>
    </main>
  );
}
