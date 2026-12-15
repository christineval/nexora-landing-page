import { ArrowRight } from 'lucide-react';
import SectionIntro from '../components/SectionIntro';
import { landingContent } from '../data/landingData';

const flowSteps = ['Supplier receipt', 'OCR', 'Review & match', 'Stock updated'];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-[1440px] scroll-mt-24 px-6 pb-24 pt-20 md:px-[84px]">
      <SectionIntro
        title="From everyday tasks to complete visibility."
        description="Get your essentials set up, process transactions and follow the details as your business grows."
      />
      <ol className="relative mt-12 grid gap-5 md:grid-cols-3">
        {landingContent.getSteps().map((step) => (
          <li
            key={step.number}
            className="rounded-3xl border border-line bg-white p-7 shadow-soft"
          >
            <span
              aria-hidden="true"
              className="flex size-12 items-center justify-center rounded-full bg-violet text-[16px] font-extrabold text-white tabular"
            >
              {step.number}
            </span>
            <h3 className="mt-6 text-[22px] font-extrabold leading-tight tracking-tight text-ink">
              {step.title}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{step.description}</p>
          </li>
        ))}
      </ol>

      <figure className="mt-[72px]">
        <div className="max-w-2xl">
          <h3 className="text-[28px] font-extrabold tracking-tight text-ink">
            Watch a receipt become stock
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            The real flow, start to finish: scan a supplier receipt, review what OCR captured,
            match the products, and update inventory.
          </p>
        </div>
        <div className="mt-7 overflow-hidden rounded-[28px] border border-line bg-deep shadow-card">
          <video
            src="/video/nexora.mp4"
            className="block aspect-video w-full"
            muted
            playsInline
            controls
            preload="metadata"
            aria-label="Demo of scanning a supplier receipt with OCR, matching products and updating inventory"
          />
        </div>
        <figcaption className="mt-5 flex flex-wrap items-center gap-2">
          {flowSteps.map((step, index) => (
            <span key={step} className="flex items-center gap-2">
              <span className="rounded-full bg-lilac px-3.5 py-1.5 text-[12px] font-bold text-violetdark">
                {step}
              </span>
              {index < flowSteps.length - 1 && (
                <ArrowRight aria-hidden="true" size={15} className="text-violet" />
              )}
            </span>
          ))}
        </figcaption>
      </figure>
    </section>
  );
}
