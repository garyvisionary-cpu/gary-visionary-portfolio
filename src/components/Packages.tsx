import { Reveal } from "./Reveal";

export function Packages() {
  return (
    <section className="packages" id="packages">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">SIMPLE PACKAGES FOR LOCAL RESTAURANTS</p>
          <h2 className="section-title">
            START WITH A FREE CONCEPT.
            <br />
            PAY ONLY IF YOU LOVE IT.
          </h2>
        </Reveal>
        <div className="package-grid">
          <Reveal>
            <article className="package-card">
              <h3>Free Concept Preview</h3>
              <p className="price">$0</p>
              <ul>
                <li>Custom homepage mockup</li>
                <li>Delivered in 48 hours</li>
                <li>Zero obligation</li>
              </ul>
              <a className="text-link" href="#contact">
                Request the free concept
              </a>
            </article>
          </Reveal>
          <Reveal delay={80}>
            <article className="package-card is-popular">
              <p className="popular-badge">MOST POPULAR</p>
              <h3>Restaurant Refresh</h3>
              <p className="price price-label">Custom Quote</p>
              <p className="package-flex">Tailored to Your Spot</p>
              <ul>
                <li>Mobile-first redesign</li>
                <li>Interactive photo menu</li>
                <li>Direct ordering & maps</li>
              </ul>
              <a className="text-link" href="#contact">
                Start a refresh
              </a>
            </article>
          </Reveal>
          <Reveal delay={160}>
            <article className="package-card">
              <h3>Full Site Launch</h3>
              <p className="price price-label">Custom Quote</p>
              <p className="package-flex">Tailored to Your Spot</p>
              <ul>
                <li>Food-forward homepage</li>
                <li>Photo menu and ordering</li>
                <li>Full multi-page launch</li>
              </ul>
              <a className="text-link" href="#contact">
                Ask for a launch quote
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
