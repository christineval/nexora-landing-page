import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Brand from './Brand';
import Button from './Button';
import { siteConfig } from '../config/site';
import ContactModal from '../sections/Contact';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openContact = () => {
    setIsMenuOpen(false);
    setIsContactOpen(true);
  };

  return (
    <>
      <header className="relative z-20">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-6 py-5 md:px-[84px]">
          <Brand onDark />
          <nav aria-label="Primary navigation" className="hidden items-center gap-9 lg:flex">
            {siteConfig.navigation.map(({ label, href }) => (
              <a
                key={href}
                className="rounded-lg px-1 py-2 text-sm font-semibold text-deepsoft transition hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                href={href}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Button onClick={openContact} variant="primaryLight" className="min-h-12 px-5">
              Contact
            </Button>
          </div>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl p-2 text-white focus-visible:outline-2 focus-visible:outline-white lg:hidden"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {isMenuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="absolute inset-x-4 top-full rounded-2xl border border-line bg-white p-5 shadow-card lg:hidden"
            onKeyDown={(event) => {
              if (event.key === 'Escape') setIsMenuOpen(false);
            }}
          >
            {siteConfig.navigation.map(({ label, href }) => (
              <a
                key={href}
                onClick={() => setIsMenuOpen(false)}
                href={href}
                className="block rounded-xl px-3 py-3 font-semibold text-ink hover:bg-lilac focus-visible:outline-2 focus-visible:outline-violet"
              >
                {label}
              </a>
            ))}
            <Button onClick={openContact} className="mt-2 min-h-12 w-full px-5">
              Contact
            </Button>
          </nav>
        )}
      </header>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  );
}
