import { useEffect, useState } from "react";
import { ContactForm } from "./components/ContactForm";
import { DemoSite } from "./components/DemoSite";
import { Examples } from "./components/Examples";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Packages } from "./components/Packages";
import { getDemoSite } from "./data/demos";

function readDemoId(hash: string) {
  const match = hash.match(/^#demo\/([a-z0-9-]+)$/);
  return match?.[1] ?? null;
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const demoId = readDemoId(hash);
  const demo = demoId ? getDemoSite(demoId) : null;
  const portfolioHash = !hash || hash === "#" || /^#(top|examples|packages|contact)$/.test(hash);

  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (demo) {
      window.scrollTo(0, 0);
      return;
    }
    const id = hash.replace(/^#/, "");
    if (!id || id.startsWith("demo/")) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [demo, hash]);

  if ((demoId && !demo) || (!demo && !portfolioHash && hash.startsWith("#demo"))) {
    return (
      <main className="demo-missing">
        <p>That demo concept is not available.</p>
        <a href="#examples">Back to Portfolio</a>
      </main>
    );
  }

  if (demo) {
    return <DemoSite site={demo} />;
  }

  return (
    <>
      <a className="skip-link" href="#top">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Examples />
        <Packages />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
