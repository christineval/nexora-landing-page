import Header from '../components/Header';
import Button from '../components/Button';
import ReceiptLedger from '../components/ReceiptLedger';
import { siteConfig } from '../config/site';

export default function Hero() {
  return (
    <div id="home" className="relative overflow-hidden bg-deep">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 size-[480px] rounded-full border-[64px] border-white/5"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 bottom-24 size-[420px] rounded-full border-[48px] border-violet/20"
      />
      <Header />
      <section className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-6 pb-20 pt-10 md:px-[84px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:pb-24 lg:pt-14">
        <div className="max-w-[560px]">
          <h1 id="hero-title" className="text-balance text-[44px] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-[58px] xl:text-[64px]">
            One platform. Every business operation.
          </h1>
          <p className="mt-6 max-w-[500px] text-[17px] leading-relaxed text-deepsoft lg:text-[19px]">
            Bring inventory, sales, purchasing, customers and finance together — and scan a
            supplier receipt once instead of retyping every line. Less manual work, clearer
            decisions.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button id="primary-cta" href={siteConfig.getStartedUrl} variant="primaryLight" withArrow>
              Open the Nexora app
            </Button>
            <Button href="#how-it-works" variant="secondaryDark">
              See how it works
            </Button>
          </div>
          <p className="mt-10 border-t border-white/20 pt-4 text-[13px] font-semibold text-white">
            Built for growing businesses{' '}
            <span className="font-medium text-deepsoft">— all your essentials in one place.</span>
          </p>
        </div>
        <ReceiptLedger />
      </section>
    </div>
  );
}
