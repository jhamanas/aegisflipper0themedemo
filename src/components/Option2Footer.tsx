import { Instagram, Linkedin, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AEGIS_CONTACT, AEGIS_LOCATION, AEGIS_OPTION2_COPY } from '../data/aegisClubData';
import { OPTION2_ROUTES } from '../data/themes';
import type { Option2ModalPayload } from './Option2HeaderDock';

interface Option2FooterProps {
  onOpenModal: (payload: Option2ModalPayload) => void;
}

const YEAR = 2026;

export function Option2Footer({ onOpenModal }: Option2FooterProps) {
  return (
    <div className="closing mt-auto">
      <footer id="contact">
        <div className="footerGrid">
          <div className="space-y-3">
            <h3 className="text-xl font-semibold">Contact</h3>
            <button
              type="button"
              className="message block text-left font-medium underline underline-offset-4"
              onClick={() => onOpenModal({ draft: 'Contact AEGIS' })}
            >
              Write a message ↗
            </button>
            <a
              href={`mailto:${AEGIS_CONTACT.email}`}
              className="block underline-offset-4 hover:underline"
            >
              {AEGIS_CONTACT.email}
            </a>
            <a
              href={AEGIS_LOCATION.mapUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-2 underline-offset-4 hover:underline"
            >
              <MapPin size={17} className="mt-0.5 shrink-0" />
              <span>
                {AEGIS_LOCATION.institution}
                <br />
                {AEGIS_LOCATION.address}
              </span>
            </a>
            <div className="flex flex-wrap gap-5 pt-1">
              {AEGIS_CONTACT.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
                >
                  {soc.label.toLowerCase().includes('insta') ? (
                    <Instagram size={16} />
                  ) : (
                    <Linkedin size={16} />
                  )}
                  <span>{soc.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold">Coordinators</h3>
            <p className="opacity-85">{AEGIS_CONTACT.facultyCoordinator}</p>
            <p className="opacity-85">{AEGIS_CONTACT.studentCoordinators.join(', ')}</p>
          </div>

          <div>
            <h3 className="mb-3 text-xl font-semibold">Pages</h3>
            <div className="footer-pages-grid grid grid-cols-2 gap-x-4 gap-y-2">
              {OPTION2_ROUTES.map((route) => (
                <Link
                  key={route.id}
                  to={route.path}
                  className="text-sm opacity-85 underline-offset-4 hover:text-[var(--primary)] hover:underline"
                >
                  {route.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="footerLogo" aria-hidden="true">
          {AEGIS_OPTION2_COPY.name}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
          <small>
            © {YEAR} {AEGIS_OPTION2_COPY.name} · Department of CSE (Cyber Security), DSCE
          </small>
          <Link to="/" className="font-mono text-xs underline underline-offset-4">
            Home Matrix ↑
          </Link>
        </div>
      </footer>
    </div>
  );
}
