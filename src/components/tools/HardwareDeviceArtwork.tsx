import type { HardwareDeviceType } from '../../data/toolkitConfig';

interface HardwareDeviceArtworkProps {
  type: HardwareDeviceType;
  className?: string;
}

/**
 * Crisp vector schematics representing iconic cybersecurity hardware tools
 * (Flipper Zero, Proxmark3, WiFi Pineapple, HackRF PortaPack, USB Rubber Ducky,
 * ChameleonUltra, Bash Bunny, Ubertooth, ESP32-CAM, Bus Pirate, FIDO2 Key, GPS SDR, Meshtastic).
 */
export function HardwareDeviceArtwork({ type, className = 'h-24 w-full' }: HardwareDeviceArtworkProps) {
  switch (type) {
    case 'flipper-zero':
      return (
        <svg viewBox="0 0 180 96" className={className} fill="none" aria-hidden="true">
          <rect x="18" y="14" width="144" height="68" rx="14" fill="#171C24" stroke="var(--hw-signal)" strokeWidth="2" />
          <rect x="28" y="24" width="66" height="44" rx="5" fill="var(--hw-lcd-bg)" stroke="#0B0D10" strokeWidth="2" />
          <rect x="34" y="31" width="20" height="3" fill="var(--hw-lcd-ink)" />
          <rect x="34" y="38" width="38" height="3" fill="var(--hw-lcd-ink)" opacity="0.8" />
          <rect x="34" y="45" width="30" height="3" fill="var(--hw-lcd-ink)" opacity="0.8" />
          <circle cx="80" cy="48" r="8" stroke="var(--hw-lcd-ink)" strokeWidth="2" />
          <circle cx="122" cy="44" r="14" stroke="var(--hw-ink)" strokeWidth="1.5" opacity="0.8" />
          <circle cx="122" cy="44" r="5" fill="var(--hw-signal)" />
          <circle cx="148" cy="60" r="6" stroke="var(--hw-ink-muted)" strokeWidth="1.5" />
          <rect x="162" y="36" width="8" height="22" rx="2" fill="var(--hw-signal)" />
        </svg>
      );

    case 'proxmark3':
      return (
        <svg viewBox="0 0 180 96" className={className} fill="none" aria-hidden="true">
          {/* Main PCB */}
          <rect x="26" y="16" width="102" height="64" rx="6" fill="#151B24" stroke="var(--hw-signal)" strokeWidth="1.8" />
          {/* HF/LF Antenna Coil */}
          <rect x="108" y="24" width="46" height="48" rx="6" fill="#1C2330" stroke="var(--hw-ink-muted)" strokeWidth="1.5" />
          <rect x="115" y="31" width="32" height="34" rx="4" stroke="var(--hw-signal)" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="131" cy="48" r="7" stroke="var(--hw-secondary)" strokeWidth="1.5" />
          {/* ARM Chip & Gold Pins */}
          <rect x="44" y="32" width="30" height="30" rx="3" fill="#0B0E14" stroke="var(--hw-ink-muted)" strokeWidth="1.4" />
          <text x="59" y="50" textAnchor="middle" fill="var(--hw-signal)" fontSize="8" fontFamily="monospace">RDV4</text>
          {/* USB Port */}
          <rect x="16" y="38" width="10" height="20" rx="2" fill="#98A2B3" />
          {/* LEDs */}
          <circle cx="38" cy="24" r="2.5" fill="var(--hw-secondary)" />
          <circle cx="48" cy="24" r="2.5" fill="var(--hw-signal)" />
        </svg>
      );

    case 'wifi-pineapple':
      return (
        <svg viewBox="0 0 180 96" className={className} fill="none" aria-hidden="true">
          {/* 4 Antennas */}
          <rect x="42" y="8" width="6" height="32" rx="3" fill="#232B38" stroke="var(--hw-ink-muted)" strokeWidth="1.2" />
          <rect x="70" y="6" width="6" height="34" rx="3" fill="#232B38" stroke="var(--hw-signal)" strokeWidth="1.2" />
          <rect x="104" y="6" width="6" height="34" rx="3" fill="#232B38" stroke="var(--hw-signal)" strokeWidth="1.2" />
          <rect x="132" y="8" width="6" height="32" rx="3" fill="#232B38" stroke="var(--hw-ink-muted)" strokeWidth="1.2" />
          {/* Chassis */}
          <rect x="30" y="38" width="120" height="44" rx="7" fill="#141922" stroke="var(--hw-signal)" strokeWidth="1.8" />
          {/* Status bar & Pineapple glyph */}
          <rect x="42" y="50" width="96" height="18" rx="3" fill="#0B0E13" stroke="#2D3748" strokeWidth="1" />
          <circle cx="54" cy="59" r="3.5" fill="var(--hw-secondary)" />
          <circle cx="67" cy="59" r="3.5" fill="var(--hw-signal)" />
          <path d="M84 59 H126" stroke="var(--hw-signal)" strokeWidth="2" strokeDasharray="4 3" />
          {/* RF Waves */}
          <path d="M62 18 Q54 12 62 6" stroke="var(--hw-signal)" strokeWidth="1.3" opacity="0.7" />
          <path d="M118 18 Q126 12 118 6" stroke="var(--hw-signal)" strokeWidth="1.3" opacity="0.7" />
        </svg>
      );

    case 'hackrf-portapack':
      return (
        <svg viewBox="0 0 180 96" className={className} fill="none" aria-hidden="true">
          {/* SMA Antenna */}
          <rect x="26" y="36" width="14" height="8" fill="#98A2B3" />
          <line x1="12" y1="40" x2="26" y2="40" stroke="var(--hw-signal)" strokeWidth="2.5" />
          {/* PortaPack Case */}
          <rect x="40" y="14" width="114" height="68" rx="8" fill="#151B24" stroke="var(--hw-signal)" strokeWidth="1.8" />
          {/* Waterfall Screen */}
          <rect x="48" y="22" width="64" height="52" rx="4" fill="#080B10" stroke="var(--hw-ink-muted)" strokeWidth="1.2" />
          {/* Spectrum Bars */}
          <polyline
            points="52,58 60,44 68,52 76,30 84,48 92,36 100,54 108,42"
            stroke="var(--hw-secondary)"
            strokeWidth="1.8"
            fill="none"
          />
          <line x1="52" y1="64" x2="108" y2="64" stroke="var(--hw-signal)" strokeWidth="1.5" strokeDasharray="2 2" />
          {/* Rotary Encoder Wheel */}
          <circle cx="133" cy="48" r="13" fill="#1E2633" stroke="var(--hw-signal)" strokeWidth="1.8" />
          <circle cx="133" cy="48" r="5" fill="var(--hw-signal)" />
          <circle cx="126" cy="24" r="2.5" fill="var(--hw-ink-muted)" />
          <circle cx="140" cy="24" r="2.5" fill="var(--hw-ink-muted)" />
        </svg>
      );

    case 'rubber-ducky':
      return (
        <svg viewBox="0 0 180 96" className={className} fill="none" aria-hidden="true">
          {/* USB-A Metal Connector */}
          <rect x="20" y="33" width="32" height="30" rx="2" fill="#B8C2D1" stroke="#475467" strokeWidth="1.5" />
          <rect x="27" y="39" width="8" height="6" fill="#1A2029" />
          <rect x="27" y="51" width="8" height="6" fill="#1A2029" />
          {/* Ducky Body */}
          <rect x="52" y="24" width="106" height="48" rx="6" fill="#171C25" stroke="var(--hw-signal)" strokeWidth="2" />
          <rect x="66" y="34" width="60" height="28" rx="3" fill="#0B0E14" stroke="var(--hw-ink-muted)" strokeWidth="1" />
          <text x="96" y="51" textAnchor="middle" fill="var(--hw-signal)" fontSize="9" fontFamily="monospace">HID // 24H</text>
          {/* microSD slot & LED */}
          <rect x="138" y="38" width="12" height="20" rx="1.5" fill="var(--hw-signal-muted)" />
          <circle cx="144" cy="30" r="2.5" fill="var(--hw-secondary)" />
        </svg>
      );

    case 'chameleon-glitcher':
      return (
        <svg viewBox="0 0 180 96" className={className} fill="none" aria-hidden="true">
          {/* Keychain Ring */}
          <circle cx="34" cy="48" r="14" stroke="var(--hw-ink-muted)" strokeWidth="2.5" />
          {/* Chameleon PCB Body */}
          <rect x="46" y="22" width="110" height="52" rx="12" fill="#161C26" stroke="var(--hw-signal)" strokeWidth="2" />
          {/* Dual Antenna Traces */}
          <circle cx="80" cy="48" r="14" stroke="var(--hw-signal)" strokeWidth="1.6" strokeDasharray="4 2" />
          <circle cx="80" cy="48" r="6" fill="var(--hw-signal)" opacity="0.85" />
          {/* Glitch Wave */}
          <polyline
            points="106,54 114,54 118,34 124,62 130,42 136,54 144,54"
            stroke="var(--hw-secondary)"
            strokeWidth="2"
            fill="none"
          />
          <circle cx="140" cy="32" r="2.5" fill="var(--hw-signal)" />
        </svg>
      );

    case 'bash-bunny':
      return (
        <svg viewBox="0 0 180 96" className={className} fill="none" aria-hidden="true">
          {/* USB Connector */}
          <rect x="18" y="34" width="28" height="28" rx="2" fill="#C4CDD9" />
          {/* Body */}
          <rect x="46" y="22" width="112" height="52" rx="6" fill="#131820" stroke="var(--hw-signal)" strokeWidth="2" />
          {/* Mode Slider Switch */}
          <rect x="60" y="32" width="38" height="12" rx="3" fill="#0A0D12" stroke="var(--hw-ink-muted)" strokeWidth="1.2" />
          <rect x="64" y="34" width="10" height="8" rx="1.5" fill="var(--hw-signal)" />
          {/* Terminal Prompt */}
          <text x="60" y="61" fill="var(--hw-secondary)" fontSize="10" fontFamily="monospace">root@ctf:~# _</text>
          {/* RGB LED */}
          <circle cx="142" cy="48" r="5" fill="var(--hw-signal)" />
          <circle cx="142" cy="48" r="9" stroke="var(--hw-signal)" strokeWidth="1" opacity="0.45" />
        </svg>
      );

    case 'ubertooth-vault':
      return (
        <svg viewBox="0 0 180 96" className={className} fill="none" aria-hidden="true">
          {/* Shield / Trophy Module */}
          <rect x="34" y="14" width="112" height="68" rx="8" fill="#141922" stroke="var(--hw-signal)" strokeWidth="1.8" />
          <path
            d="M90 24 L112 32 V49 C112 61 102 70 90 74 C78 70 68 61 68 49 V32 L90 24 Z"
            fill="#0D1118"
            stroke="var(--hw-signal)"
            strokeWidth="2"
          />
          <path d="M82 48 L88 54 L99 42" stroke="var(--hw-secondary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="48" cy="28" r="3" fill="var(--hw-signal)" />
          <circle cx="132" cy="28" r="3" fill="var(--hw-secondary)" />
          <line x1="44" y1="68" x2="62" y2="68" stroke="var(--hw-ink-muted)" strokeWidth="1.5" />
          <line x1="118" y1="68" x2="136" y2="68" stroke="var(--hw-ink-muted)" strokeWidth="1.5" />
        </svg>
      );

    case 'esp32-cam':
      return (
        <svg viewBox="0 0 180 96" className={className} fill="none" aria-hidden="true">
          <rect x="36" y="16" width="108" height="64" rx="6" fill="#141922" stroke="var(--hw-signal)" strokeWidth="1.8" />
          {/* Camera Lens */}
          <circle cx="84" cy="48" r="20" fill="#0A0D12" stroke="var(--hw-ink-muted)" strokeWidth="2" />
          <circle cx="84" cy="48" r="12" stroke="var(--hw-signal)" strokeWidth="2" />
          <circle cx="84" cy="48" r="5" fill="var(--hw-secondary)" />
          {/* Flash LED */}
          <rect x="116" y="28" width="14" height="14" rx="3" fill="#232B38" stroke="var(--hw-signal)" strokeWidth="1.4" />
          <circle cx="123" cy="35" r="3.5" fill="var(--hw-signal)" />
          {/* GPIO Pins */}
          <circle cx="46" cy="28" r="2.2" fill="var(--hw-signal)" />
          <circle cx="46" cy="38" r="2.2" fill="var(--hw-signal)" />
          <circle cx="46" cy="48" r="2.2" fill="var(--hw-signal)" />
          <circle cx="46" cy="58" r="2.2" fill="var(--hw-signal)" />
          <circle cx="46" cy="68" r="2.2" fill="var(--hw-signal)" />
        </svg>
      );

    case 'bus-pirate':
      return (
        <svg viewBox="0 0 180 96" className={className} fill="none" aria-hidden="true">
          <rect x="26" y="18" width="128" height="60" rx="8" fill="#151B24" stroke="var(--hw-signal)" strokeWidth="1.8" />
          {/* Mini Display */}
          <rect x="40" y="28" width="56" height="36" rx="4" fill="var(--hw-lcd-bg)" />
          <text x="68" y="44" textAnchor="middle" fill="var(--hw-lcd-ink)" fontSize="8" fontWeight="bold" fontFamily="monospace">JTAG/SPI</text>
          <text x="68" y="56" textAnchor="middle" fill="var(--hw-lcd-ink)" fontSize="7" fontFamily="monospace">3.3V OK</text>
          {/* 10-Pin Shrouded Header */}
          <rect x="108" y="28" width="34" height="40" rx="3" fill="#0B0E14" stroke="var(--hw-ink-muted)" strokeWidth="1.4" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              <circle cx="118" cy={35 + row * 8} r="2.2" fill="var(--hw-signal)" />
              <circle cx="132" cy={35 + row * 8} r="2.2" fill="var(--hw-secondary)" />
            </g>
          ))}
        </svg>
      );

    case 'genesis-key':
      return (
        <svg viewBox="0 0 180 96" className={className} fill="none" aria-hidden="true">
          <rect x="24" y="34" width="24" height="28" rx="2" fill="#D0D7E2" />
          <rect x="48" y="24" width="106" height="48" rx="8" fill="#161C25" stroke="var(--hw-signal)" strokeWidth="2" />
          {/* Touch capacitive ring */}
          <circle cx="96" cy="48" r="15" stroke="var(--hw-signal)" strokeWidth="2.5" />
          <circle cx="96" cy="48" r="7" fill="var(--hw-secondary)" opacity="0.85" />
          {/* Keyhole */}
          <circle cx="138" cy="48" r="6" fill="#090B0E" stroke="var(--hw-ink-muted)" strokeWidth="1.5" />
        </svg>
      );

    case 'gps-sdr':
      return (
        <svg viewBox="0 0 180 96" className={className} fill="none" aria-hidden="true">
          <rect x="30" y="16" width="120" height="64" rx="8" fill="#141922" stroke="var(--hw-signal)" strokeWidth="1.8" />
          <circle cx="72" cy="48" r="22" stroke="var(--hw-signal)" strokeWidth="1.4" strokeDasharray="3 3" />
          <circle cx="72" cy="48" r="12" stroke="var(--hw-ink-muted)" strokeWidth="1.2" />
          <circle cx="72" cy="48" r="4" fill="var(--hw-secondary)" />
          <line x1="72" y1="22" x2="72" y2="74" stroke="var(--hw-signal)" strokeWidth="1" opacity="0.5" />
          <line x1="46" y1="48" x2="98" y2="48" stroke="var(--hw-signal)" strokeWidth="1" opacity="0.5" />
          <text x="106" y="42" fill="var(--hw-signal)" fontSize="8" fontFamily="monospace">12.90°N</text>
          <text x="106" y="55" fill="var(--hw-ink)" fontSize="8" fontFamily="monospace">77.56°E</text>
          <text x="106" y="68" fill="var(--hw-secondary)" fontSize="7" fontFamily="monospace">DSCE HQ</text>
        </svg>
      );

    case 'meshtastic-lora':
      return (
        <svg viewBox="0 0 180 96" className={className} fill="none" aria-hidden="true">
          {/* LoRa Antenna */}
          <rect x="44" y="8" width="8" height="28" rx="3" fill="#232B38" stroke="var(--hw-signal)" strokeWidth="1.4" />
          <path d="M34 18 Q26 12 34 6" stroke="var(--hw-signal)" strokeWidth="1.4" />
          <path d="M62 18 Q70 12 62 6" stroke="var(--hw-signal)" strokeWidth="1.4" />
          {/* Radio Board */}
          <rect x="34" y="34" width="112" height="48" rx="7" fill="#141922" stroke="var(--hw-signal)" strokeWidth="1.8" />
          {/* OLED Screen */}
          <rect x="46" y="44" width="56" height="28" rx="3" fill="#080B10" stroke="var(--hw-ink-muted)" strokeWidth="1.2" />
          <text x="52" y="56" fill="var(--hw-secondary)" fontSize="7.5" fontFamily="monospace">RX: AEGIS</text>
          <text x="52" y="66" fill="var(--hw-signal)" fontSize="7.5" fontFamily="monospace">CH: 868MHz</text>
          {/* Tx Button */}
          <circle cx="124" cy="58" r="10" fill="#1E2532" stroke="var(--hw-signal)" strokeWidth="1.8" />
          <circle cx="124" cy="58" r="4" fill="var(--hw-signal)" />
        </svg>
      );
  }
}
