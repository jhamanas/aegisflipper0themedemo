import { ArrowDown, ArrowUpRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AEGIS_LOCATION, AEGIS_OPTION2_COPY } from '../data/aegisClubData';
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
            const col = i % 5;
            const row = Math.floor(i / 5);
            const distance = Math.abs(col - 2) + Math.abs(row - 2);
            return (
              <div
                key={i}
                className={`cell cell${i}`}
                style={{
                  ['--distance' as string]: distance,
                  ['--col' as string]: col,
                  ['--row' as string]: row,
                }}
              />
            );
          })}
        </div>

        {/* Hero Typography & Corner Blocks */}
        <div className="heroCopy">
          <a
            href={AEGIS_LOCATION.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="kicker"
            aria-label="Open DSCE Bengaluru campus location on Google Maps"
          >
            <AtlasIcon />
            <span>DSCE &nbsp;/&nbsp; BENGALURU</span>
          </a>

          <h1 aria-label={AEGIS_OPTION2_COPY.name}>
            {[...AEGIS_OPTION2_COPY.name].map((letter, idx) => (
              <span key={idx} className="letter" aria-hidden="true">
                {letter}
              </span>
            ))}
          </h1>

          <div className="subtitle">Cyber Security Club</div>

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
          <Link to="/about" aria-label="ABOUT">
            <ArrowDown size={16} />
            <span>ABOUT</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
