export function BrandCrest({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 68"
      width={120}
      height={68}
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="4"
        y="4"
        width="112"
        height="60"
        rx="30"
        fill="#241710"
        stroke="#d6b26f"
        strokeWidth="2"
      />
      <rect
        x="8.5"
        y="8.5"
        width="103"
        height="51"
        rx="25.5"
        stroke="#d6b26f"
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      <path d="M60 13 L64.5 18.5 L60 24 L55.5 18.5 Z" fill="#d9301f" stroke="#f3eadb" strokeWidth="0.9" />
      <text
        x="60"
        y="45"
        textAnchor="middle"
        fill="#f6e9d6"
        fontFamily="Fraunces, Georgia, serif"
        fontStyle="italic"
        fontSize="21"
        fontWeight="500"
        letterSpacing="1.2"
      >
        AKJ
      </text>
      <text
        x="60"
        y="55"
        textAnchor="middle"
        fill="#d6b26f"
        fontFamily="Instrument Sans, sans-serif"
        fontSize="6.4"
        fontWeight="600"
        letterSpacing="2.2"
      >
        TEZPUR
      </text>
    </svg>
  );
}

export function SocialIcon({ id }: { id: 'facebook' | 'whatsapp' | 'maps' | 'website' }) {
  if (id === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v5h4v-5h3l1-4h-4V8a1 1 0 0 1 1-1z" />
      </svg>
    );
  }
  if (id === 'whatsapp') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5z" />
        <path d="M9.5 9.2c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .4-.1.6l-.4.5c.4.8 1.2 1.6 2 2l.5-.4c.2-.1.4-.2.6-.1l1.4.6c.3.1.4.3.4.5v.5c0 .3-.2.6-.5.7-.6.3-1.8.2-3.4-.7-1.6-.9-2.8-2.3-3.2-3.3-.4-1-.3-1.8.4-2.3z" />
      </svg>
    );
  }
  if (id === 'maps') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  );
}

export function PlatformIcon({ id }: { id: 'google' | 'justdial' | 'instagram' }) {
  if (id === 'google') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
        <circle cx="12" cy="9" r="2.5" />
      </svg>
    );
  }
  if (id === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.5-.8z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M6 3h12l4 6-10 12L2 9l4-6z" />
      <path d="M2 9h20" />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function CompassIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M15.5 8.5l-2 5-5 2 2-5z" />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}

export function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" />
    </svg>
  );
}

export function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
    </svg>
  );
}

export function DiamondCrestIcon() {
  return (
    <svg viewBox="0 0 120 112" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M30 34h60l18 24-48 44-48-44 18-24z" />
      <path d="M12 58h96M30 34l14 24 16 44 16-44 14-24" />
    </svg>
  );
}
