import { Check } from 'lucide-react';
import { landingContent } from '../data/landingData';

export default function Benefits() {
  return (
    <section id="why-nexora" className="scroll-mt-12 bg-violet text-white">
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-[84px] lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-20">
          <div>
            <h2 className="text-balance text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] md:text-[48px]">
              Less busywork. More business momentum.
            </h2>
            <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[#efeaff]">
              A simpler way to keep your people, products, and processes in sync.
            </p>
          </div>
          <div className="grid gap-x-12 sm:grid-cols-2">
            {landingContent.getBenefits().map((benefit) => (
              <article key={benefit.title} className="border-t border-white/30 py-6">
                <span className="flex size-8 items-center justify-center rounded-full bg-white text-violet">
                  <Check aria-hidden="true" size={17} strokeWidth={3} />
                </span>
                <h3 className="mt-4 text-[20px] font-extrabold leading-snug tracking-tight">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#efeaff]">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
