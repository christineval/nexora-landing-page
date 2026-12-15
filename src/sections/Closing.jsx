import Brand from '../components/Brand';
import Button from '../components/Button';
import ContactModal from '../sections/Contact';
import { siteConfig } from '../config/site';
import { useState } from 'react';

export default function Closing() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openContact = () => {
    setIsMenuOpen(false);
    setIsContactOpen(true);
  };

  return (
    <>
      <section id="contact" className="mx-auto max-w-[1440px] scroll-mt-24 px-6 pb-16 pt-4 md:px-[84px]">
        <div className="overflow-hidden rounded-[32px] bg-deep shadow-card">
          <div className="px-7 py-14 md:px-14 md:py-16">
            <h2 className="max-w-2xl text-balance text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] text-white md:text-[48px]">
              Ready for a more connected business?
            </h2>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-deepsoft">
              Start organizing your operations with Nexora.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button onClick={openContact} variant="primaryLight" className="min-h-12 px-7">
                Contact
              </Button>
              <Button href="#how-it-works" variant="secondaryDark" className="min-h-12 px-7">
                See how it works
              </Button>
            </div>
            <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
          </div>
          <div className="flex flex-col gap-3 border-t border-white/20 px-7 py-6 sm:flex-row sm:items-center sm:justify-between md:px-14">
            <Brand compact onDark />
            <p className="text-[13px] font-medium text-deepsoft">
              Business operations, thoughtfully connected.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
