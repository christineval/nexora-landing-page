import { ArrowRight } from 'lucide-react';
import { landingContent } from '../data/landingData';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="atlas-process" aria-labelledby="process-title">
      <div className="atlas-shell">
        <div className="process-heading">
          <h2 id="process-title">
            From everyday tasks
            <br />
            to complete visibility.
          </h2>
          <p>
            Get your essentials set up, process transactions and follow the details as
            your business grows.
          </p>
        </div>
        <ol className="process-steps">
          {landingContent.getSteps().map((step, index) => (
            <li key={step.number}>
              <div className="process-marker">
                <span>{step.number}</span>
                {index < 2 && <ArrowRight size={22} aria-hidden="true" />}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
