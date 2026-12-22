import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, ImageOff, MoveRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { assetUrl } from '../utils/assetUrl';

const SHIELD_PATHS = [
  'M9 257L44 178Q53 195 77 225L63 257ZM256 257L221 178Q212 195 188 225L202 257Z',
  'M64 139L121 5H144L201 139Q195 160 173 184L133 99L92 184Q73 164 64 139Z',
  'M28 60Q66 54 97 37L80 71L53 81Q52 170 133 225Q214 170 212 81L185 71L168 37Q199 54 237 60Q247 189 133 254Q18 189 28 60Z',
];

export function ShieldBadgeSvg() {
  return (
    <svg className="badge" viewBox="0 0 266 266" aria-hidden="true">
      {SHIELD_PATHS.map((d) => (
        <path key={d} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}

export function AtlasIcon() {
  return (
    <svg viewBox="-32 -32 64 64" stroke="currentColor" fill="none" strokeWidth="1.6" aria-hidden="true">
      <circle r="29" />
      <ellipse rx="14" ry="29" />
      <path d="M0 -29V29 M-29 0H29 M-24 -16Q0 -6 24 -16 M-24 16Q0 6 24 16" />
    </svg>
  );
}

const HANDHELD_PAGES = [
  { label: 'About', path: '/about' },
  { label: 'Events', path: '/events' },
  { label: 'Projects', path: '/projects' },
  { label: 'Gallery', path: '/gallery' },
];

/** A decorative handheld with a usable page selector. */
export function HandheldHero() {
  const [selected, setSelected] = useState(0);
  const navigate = useNavigate();
  const step = (delta: number) =>
    setSelected((index) => (index + delta + HANDHELD_PAGES.length) % HANDHELD_PAGES.length);

  return (
    <div className="handheld-hero" aria-label="AEGIS page selector">
      <div className="handheld-shell">
        <div className="handheld-top" aria-hidden="true"><i /> AEGIS ZERO <span>01</span></div>
        <div className="handheld-bezel">
          <div className="handheld-screen">
            <div className="handheld-status"><ShieldBadgeSvg /> <span>PAGE MENU</span></div>
            {HANDHELD_PAGES.map((page, index) => (
              <button
                key={page.path}
                type="button"
                aria-pressed={selected === index}
                onClick={() => setSelected(index)}
              >
                <span>{page.label}</span><span>0{index + 1}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="handheld-controls">
          <div className="handheld-pad">
            <button className="pad-up" type="button" aria-label="Previous page" onClick={() => step(-1)}><ChevronUp size={15} /></button>
            <button className="pad-left" type="button" aria-label="Previous page" onClick={() => step(-1)}><ChevronLeft size={15} /></button>
            <button className="pad-center" type="button" aria-label={`Open ${HANDHELD_PAGES[selected].label}`} onClick={() => navigate(HANDHELD_PAGES[selected].path)}>OK</button>
            <button className="pad-right" type="button" aria-label="Next page" onClick={() => step(1)}><ChevronRight size={15} /></button>
            <button className="pad-down" type="button" aria-label="Next page" onClick={() => step(1)}><ChevronDown size={15} /></button>
          </div>
          <span>SELECT<br />TO OPEN</span>
        </div>
        <Link className="handheld-open" to={HANDHELD_PAGES[selected].path}>Open {HANDHELD_PAGES[selected].label} <MoveRight size={14} /></Link>
      </div>
    </div>
  );
}

export function ChromeShieldSculpture() {
  const shieldUrl = assetUrl('/assets/club/option2-shield.webp');

  return (
    <div className="sculpture" aria-hidden="true">
      <div className="glass-enter">
        <div className="glass-aura" />
        <svg className="halo" viewBox="-300 -300 600 600" fill="none" stroke="currentColor">
          <circle r="265" opacity="0.22" strokeWidth="0.7" />
          <circle r="259" opacity="0.42" strokeDasharray="1 7" strokeWidth="2" />
          <circle r="275" strokeDasharray="50 150 2 10 2 650" className="haloArc" />
          {Array.from({ length: 52 }, (_, i) => (
            <circle
              key={i}
              cx={Math.sin(i * 137) * (208 + i * 2.08)}
              cy={Math.cos(i * 137) * (208 + i * 2.08)}
              r={i % 4 === 0 ? 1.4 : 0.65}
              fill="currentColor"
              stroke="none"
              className="dust"
              style={{ animationDelay: `${-i * 0.26}s` }}
            />
          ))}
        </svg>
        <div className="glass-pointer">
          <div className="metalFloat">
            <div
              className="backup"
              style={{ ['--stamp' as string]: `url(${shieldUrl})` }}
            >
              <img alt="" src={shieldUrl} draggable={false} />
            </div>
            <i className="scanRay" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function HorizonWaveField() {
  return (
    <svg className="field" viewBox="0 0 1500 480" preserveAspectRatio="none" aria-hidden="true">
      {Array.from({ length: 39 }, (_, i) => (
        <path
          key={i}
          d={`M-10 ${202 + i * 6} C340 ${540 - i * 6} 550 ${180 + i * 8} 880 ${310 + i * 3} S1350 ${305 - i * 6} 1520 ${78 + i * 7}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="0.75"
          opacity={0.12 + 0.22 * Math.cos(i * 0.13) ** 2}
          strokeDasharray="1.3 4"
        />
      ))}
    </svg>
  );
}

export function ProjectDotCanvas({ index }: { index: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const points: Array<[number, number, number]> = [];
    for (let e = 0; e < 46; e++) {
      for (let s = 0; s < 32; s++) {
        const a = (e * Math.PI) / 23;
        const x = (s * Math.PI) / 16;
        if (index === 0) {
          const b: [number, number, number] = [e / 23 - 1, s / 16 - 1, 1];
          for (let k = 0; k < 3; k++) {
            points.push([...b]);
            const first = b.shift()!;
            b.push(first);
          }
        } else if (index === 1) {
          points.push([
            (1 + 0.4 * Math.cos(x)) * Math.cos(a),
            (1 + 0.4 * Math.cos(x)) * Math.sin(a),
            0.4 * Math.sin(x),
          ]);
        } else {
          points.push([
            Math.cos(a) * Math.sin(x),
            Math.cos(x) * 1.33,
            Math.sin(a) * Math.sin(x),
          ]);
        }
      }
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId = 0;
    let lastTick = 0;
    let pointerX = 0;
    let pointerY = 0;
    let isVisible = false;

    const draw = (now: number) => {
      if (isVisible) {
        if (now - lastTick > 32 || !lastTick) {
          lastTick = now;
          const yaw = (reducedMotion.matches ? 0 : now * 0.00038) + pointerX + 0.35;
          const pitch = pointerY + 0.45;
          ctx.clearRect(0, 0, 600, 480);
          ctx.fillStyle = getComputedStyle(canvas).color;

          for (const [px, py, pz] of points) {
            const x1 = px * Math.cos(yaw) - pz * Math.sin(yaw);
            const z1 = px * Math.sin(yaw) + pz * Math.cos(yaw);
            const y2 = py * Math.cos(pitch) - z1 * Math.sin(pitch);
            const z2 = py * Math.sin(pitch) + z1 * Math.cos(pitch);
            const scale = 126 / (1 - 0.13 * z2);
            const size = 2.5 + z2 * 0.85;
            ctx.globalAlpha = Math.max(0.15, Math.min(0.95, 0.53 + z2 * 0.26));
            ctx.fillRect(300 + x1 * scale, 240 + y2 * scale, size, size);
          }
        }
        if (!reducedMotion.matches) {
          frameId = requestAnimationFrame(draw);
        }
      }
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      cancelAnimationFrame(frameId);
      if (isVisible) {
        draw(performance.now());
      }
    });

    canvas.onpointermove = (ev) => {
      if (!reducedMotion.matches && canvas.clientWidth && canvas.clientHeight) {
        pointerX = ev.offsetX / canvas.clientWidth - 0.5;
        pointerY = ev.offsetY / canvas.clientHeight - 0.5;
      }
    };

    observer.observe(canvas);
    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      canvas.onpointermove = null;
    };
  }, [index]);

  return <canvas width={600} height={480} ref={canvasRef} aria-hidden="true" />;
}

export function OrbitMetricSvg({ variant = 0 }: { variant?: 0 | 1 }) {
  return (
    <svg viewBox="0 0 400 230" fill="none" aria-hidden="true" className={`orbit v${variant}`}>
      {Array.from({ length: 17 }, (_, i) => (
        <g key={i} style={{ ['--n' as string]: i }}>
          <ellipse
            cx="200"
            cy="115"
            rx={variant === 0 ? 10 + i * 11 : 168}
            ry={variant === 0 ? 96 : 42}
            transform={variant === 0 ? undefined : `rotate(${i * 10} 200 115)`}
            stroke="currentColor"
            strokeOpacity="0.32"
          />
          <circle
            cx={variant === 0 ? 24 + i * 22 : 200 + 168 * Math.cos(i * 0.37)}
            cy={variant === 0 ? 115 : 115 + 90 * Math.sin(i * 0.37)}
            r="3.3"
            fill="var(--accent)"
          />
        </g>
      ))}
    </svg>
  );
}

interface SafePhotoProps {
  src: string;
  fallbackSrc?: string;
  fallbackLightBg?: boolean;
  alt: string;
  className?: string;
}

export function SafePhoto(props: SafePhotoProps) {
  return <PhotoContent key={props.src} {...props} />;
}

function PhotoContent({
  src,
  fallbackSrc,
  fallbackLightBg = false,
  alt,
  className = '',
}: SafePhotoProps) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'empty'>('primary');
  const [loaded, setLoaded] = useState(false);
  const activeSrc =
    stage === 'primary' ? src : stage === 'fallback' && fallbackSrc ? fallbackSrc : null;
  const useLightBg = stage === 'fallback' && fallbackLightBg;

  if (!activeSrc || stage === 'empty') {
    return (
      <div className="flex h-full min-h-[160px] w-full flex-col items-center justify-center gap-2 rounded-lg border border-white/15 bg-black/40 p-4 text-center">
        <ImageOff className="h-6 w-6 text-[var(--primary)] opacity-80" />
        <span className="font-mono text-xs">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`safe-photo h-full w-full ${useLightBg ? 'rounded-lg bg-[#FFFDF7] p-3' : ''}`} data-loaded={loaded}>
      {!loaded && <span className="photo-placeholder" aria-hidden="true" />}
      <img
        src={activeSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setLoaded(false);
          if (stage === 'primary' && fallbackSrc) {
            setStage('fallback');
          } else {
            setStage('empty');
          }
        }}
        className={className}
      />
    </div>
  );
}
