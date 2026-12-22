import { ArrowDown, ArrowUpRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AEGIS_OPTION2_COPY } from '../data/aegisClubData';
import type { Option2ModalPayload } from './Option2HeaderDock';
import { AtlasIcon, ChromeShieldSculpture } from './Option2Visuals';

interface Option2HomePageProps {
  onOpenModal: (payload: Option2ModalPayload) => void;
}

export function Option2HomePage({ onOpenModal }: Option2HomePageProps) {
  return (
    <main className="home-main">
      <section id="home" className="hero" aria-label="AEGIS Home">
        <div className="glow" aria-hidden="true" />

        {/* 5x5 Bento Matrix Grid on desktop; consolidated 7-panel Option 2 grid on mobile */}
        <div className="matrixTiles" aria-hidden="true">
          {Array.from({ length: 25 }, (_, i) => {
            const distance = Math.abs((i % 5) - 2) + Math.abs(Math.floor(i / 5) - 2);
            return (
              <div
                key={i}
                className={`cell cell${i}`}
                style={{ ['--distance' as string]: distance }}
              />
            );
          })}
        </div>

        {/* Hero Typography & Corner Blocks */}
        <div className="heroCopy">
          <div className="kicker">
            <AtlasIcon />
            <span>DSCE &nbsp;/&nbsp; BENGALURU</span>
          </div>

          <h1 aria-label={AEGIS_OPTION2_COPY.name}>
            {[...AEGIS_OPTION2_COPY.name].map((letter, idx) => (
              <span key={idx} className="letter" aria-hidden="true">
                {letter}
              </span>
            ))}
          </h1>

          <div className="subtitle">Cyber Security Club</div>

          <p>
            The official club of the Department of Cyber Security, Dayananda Sagar College of
            Engineering.
          </p>

          <div className="actions">
            <Link to="/events">
              <span>Explore events</span>
              <ArrowUpRight />
            </Link>
            <button
              type="button"
              onClick={() => onOpenModal({ draft: 'Join AEGIS' })}
            >
              <Plus />
              <span>Join AEGIS</span>
            </button>
          </div>
        </div>

        {/* Orbiting Radar + Floating Brushed Chrome Shield */}
        <ChromeShieldSculpture />

        {/* Bottom Telemetry Readout */}
        <div className="readout">
          <Link to="/about">
            <ArrowDown size={16} />
            <span>Open About &amp; Modules</span>
          </Link>
          <span>{AEGIS_OPTION2_COPY.tagline}</span>
          <span>
            <i className="beacon" />
            System online
          </span>
        </div>
      </section>
    </main>
  );
}
