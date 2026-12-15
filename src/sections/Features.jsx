import { ArrowRight, Boxes, ChartNoAxesColumn, ClipboardList, ReceiptText, TrendingUp, Users } from 'lucide-react';
import { landingContent } from '../data/landingData';
import SectionIntro from '../components/SectionIntro';

const icons = { Boxes, TrendingUp, ClipboardList, Users, ReceiptText, ChartNoAxesColumn };
const flowSteps = ['Receipt', 'Review', 'Match', 'Stock'];

export default function Features() {
  return (
    <section id="product" className="mx-auto max-w-[1440px] scroll-mt-20 px-6 pb-24 pt-20 md:px-[84px]">
      <SectionIntro
        title="Everything your business needs, connected."
        description="Manage day-to-day operations without switching between spreadsheets and disconnected tools."
      />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {[...landingContent.getFeatures()]
          .sort((a, b) => (a.id === 'purchasing' ? -1 : b.id === 'purchasing' ? 1 : 0))
          .map((feature) => {
          const Icon = icons[feature.icon];
          const isReceipt = feature.id === 'purchasing';
          return (
            <article
              key={feature.id}
              className={`rounded-3xl border border-line bg-white p-7 shadow-soft transition-shadow hover:shadow-card ${
                isReceipt ? 'md:col-span-2 md:row-span-2 md:p-9' : ''
              }`}
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-lilac text-violet">
                <Icon size={22} strokeWidth={2} aria-hidden="true" />
              </span>
              <h3
                className={`mt-6 font-extrabold tracking-tight text-ink ${
                  isReceipt ? 'text-[26px] leading-tight' : 'text-[20px]'
                }`}
              >
                {feature.title}
              </h3>
              <p
                className={`mt-3 leading-relaxed text-muted ${
                  isReceipt ? 'max-w-xl text-[16px]' : 'text-[15px]'
                }`}
              >
                {feature.description}
              </p>
              {isReceipt && (
                <ol className="mt-7 flex flex-wrap items-center gap-2" aria-label="Receipt scanning steps">
                  {flowSteps.map((step, index) => (
                    <li key={step} className="flex items-center gap-2">
                      <span className="rounded-full bg-violet px-3.5 py-1.5 text-[12px] font-bold text-white">
                        {step}
                      </span>
                      {index < flowSteps.length - 1 && (
                        <ArrowRight aria-hidden="true" size={14} className="text-violet" />
                      )}
                    </li>
                  ))}
                </ol>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
