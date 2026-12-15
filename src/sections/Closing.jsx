import { useState } from 'react';
import Brand from '../components/Brand';
import Button from '../components/Button';
import ContactModal from './Contact';

export default function Closing() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  return (
    <section id="contact" className="atlas-closing">
      <div className="atlas-shell">
        <div className="closing-content">
          <h2>
            Ready for a more
            <br />
            <span>connected business?</span>
          </h2>
          <div>
            <p>Start organizing your operations with Nexora.</p>
            <div className="closing-actions">
              <Button
                onClick={() => setIsContactOpen(true)}
                variant="primaryLight"
                withArrow
              >
                Contact
              </Button>
              <a href="#how-it-works" className="atlas-text-link">
                See how it works
              </a>
            </div>
          </div>
        </div>
        <footer className="atlas-footer">
          <Brand compact onDark />
          <p>Business operations, thoughtfully connected.</p>
          <a href="#home" className="atlas-text-link">
            Back to top
          </a>
        </footer>
      </div>
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </section>
  );
}
