import Header from '../components/Header';
import Button from '../components/Button';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/site';

export default function Hero() {
  return (
    <div id="home" className="atlas-intro">
      <Header />
      <section className="atlas-shell hero-layout" aria-labelledby="hero-title">
        <h1 id="hero-title">
          One platform.
          <br />
          <span>Every business</span>
          <br />
          operation.
        </h1>
        <div className="hero-aside">
          <p>
            Bring inventory, sales, purchasing, customers and finance together and scan
            a supplier receipt once instead of retyping every line. Less manual work,
            clearer decisions.
          </p>
          <div className="hero-actions">
            <Button id="primary-cta" href={siteConfig.getStartedUrl} withArrow>
              Open the Nexora app
            </Button>
          </div>
        </div>
        <div className="hero-footnote">
          <p>
            Built for growing businesses <span>— all your essentials in one place.</span>
          </p>
          <a href="#how-it-works" className="atlas-text-link">
            See how it works <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
