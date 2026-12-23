import { BeforeAfter } from "./BeforeAfter";
import { ArrowIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <Reveal className="hero-copy">
          <p className="eyebrow">WEB DESIGN • MESA &amp; THE EAST VALLEY</p>
          <h1>
            WE TURN LOCAL
            <br />
            FAVORITES INTO
            <br />
            <span>STANDOUT BRANDS</span>
          </h1>
          <p className="lede">
            Outdated sites cost local restaurants hungry customers. I build modern sites with clear
            menus, direct ordering, and food photography for Mesa, Scottsdale, Gilbert, Queen Creek,
            Chandler, and the East Valley.
          </p>
          <div className="hero-actions">
            <a className="btn btn-dark" href="#examples">
              View Examples
              <ArrowIcon />
            </a>
            <a className="btn btn-ghost" href="#contact">
              Free Concept Preview
              <ArrowIcon />
            </a>
          </div>
        </Reveal>
        <Reveal className="hero-visual" delay={120}>
          <BeforeAfter />
        </Reveal>
      </div>
    </section>
  );
}
