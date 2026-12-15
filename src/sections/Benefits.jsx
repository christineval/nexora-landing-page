import { landingContent } from '../data/landingData';

export default function Benefits() {
  return (
    <section
      id="why-nexora"
      className="atlas-benefits atlas-shell"
      aria-labelledby="benefits-title"
    >
      <div className="benefits-heading">
        <h2 id="benefits-title">
          Less busywork.
          <br />
          <span>More business momentum.</span>
        </h2>
        <p>A simpler way to keep your people, products, and processes in sync.</p>
      </div>
      <div className="benefits-list">
        {landingContent.getBenefits().map((benefit) => (
          <article key={benefit.title}>
            <h3>{benefit.title}</h3>
            <p>{benefit.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
