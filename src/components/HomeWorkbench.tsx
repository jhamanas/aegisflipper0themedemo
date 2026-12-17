import { ArrowRight, Compass } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { FlipperZeroHero } from './tools/FlipperZeroHero';
import type { ToolModuleConfig } from '../data/toolkitConfig';

export function HomeWorkbench() {
  const navigate = useNavigate();
  const handleSelectModule = (mod: ToolModuleConfig) => navigate(mod.destinationUrl);

  return (
    <main className="aegis-home">
      <section className="aegis-hero" aria-label="AEGIS Flipper Zero home">
        <div className="aegis-tiles" aria-hidden="true">
          {Array.from({ length: 25 }, (_, i) => <div className="aegis-tile" key={i} />)}
        </div>
        <div className="aegis-hero-glow" aria-hidden="true" />

        <h1 className="aegis-hero-wordmark" aria-label="AEGIS">
          {['A', 'E', 'G', 'I', 'S'].map((letter, idx) => (
            <span className="aegis-hero-letter" aria-hidden="true" key={idx}>{letter}</span>
          ))}
        </h1>

        <div className="aegis-hero-corner aegis-hero-hello">
          <div>HELLO,<br />WE ARE<br />AEGIS.</div>
          <span className="mt-2 block text-[10px] opacity-80 sm:text-[11px]">DSCE · Bengaluru</span>
        </div>

        <div className="aegis-hero-corner aegis-hero-planet" aria-hidden="true">
          <Compass className="h-9 w-9 sm:h-14 sm:w-14" strokeWidth={1.15} />
        </div>

        <div className="aegis-hero-corner aegis-hero-identity">Cyber<br />Security<br />Club.</div>

        <div className="aegis-hero-centerpiece">
          <div className="w-full max-w-[490px]">
            <FlipperZeroHero onSelectModule={handleSelectModule} />
          </div>
        </div>

        <Link to="/node/events" className="aegis-hero-corner aegis-hero-explore">
          <ArrowRight className="h-5 w-5" />
          <span>Explore events</span>
        </Link>

        <div className="aegis-hero-corner aegis-hero-barcode" aria-hidden="true">
          <i className="aegis-barcode-bars" />
          <span>AEGIS_CSCY</span>
        </div>

      </section>
    </main>
  );
}
