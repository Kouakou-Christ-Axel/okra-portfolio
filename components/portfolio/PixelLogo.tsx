"use client";

export default function PixelLogo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 40"
      className={`pixel-render ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Pixel art "CJ" monogram */}
      {/* C letter - cyan */}
      <rect x="4" y="4" width="4" height="4" fill="#00f5d4" />
      <rect x="8" y="4" width="4" height="4" fill="#00f5d4" />
      <rect x="12" y="4" width="4" height="4" fill="#00f5d4" />
      <rect x="4" y="8" width="4" height="4" fill="#00f5d4" />
      <rect x="4" y="12" width="4" height="4" fill="#00f5d4" />
      <rect x="4" y="16" width="4" height="4" fill="#00f5d4" />
      <rect x="4" y="20" width="4" height="4" fill="#00f5d4" />
      <rect x="4" y="24" width="4" height="4" fill="#00f5d4" />
      <rect x="4" y="28" width="4" height="4" fill="#00f5d4" />
      <rect x="8" y="28" width="4" height="4" fill="#00f5d4" />
      <rect x="12" y="28" width="4" height="4" fill="#00f5d4" />

      {/* J letter - magenta */}
      <rect x="24" y="4" width="4" height="4" fill="#f72585" />
      <rect x="28" y="4" width="4" height="4" fill="#f72585" />
      <rect x="32" y="4" width="4" height="4" fill="#f72585" />
      <rect x="36" y="4" width="4" height="4" fill="#f72585" />
      <rect x="30" y="8" width="4" height="4" fill="#f72585" />
      <rect x="30" y="12" width="4" height="4" fill="#f72585" />
      <rect x="30" y="16" width="4" height="4" fill="#f72585" />
      <rect x="30" y="20" width="4" height="4" fill="#f72585" />
      <rect x="30" y="24" width="4" height="4" fill="#f72585" />
      <rect x="24" y="28" width="4" height="4" fill="#f72585" />
      <rect x="28" y="28" width="4" height="4" fill="#f72585" />
      <rect x="20" y="24" width="4" height="4" fill="#f72585" />

      {/* Decorative pixel diamond - purple */}
      <rect x="18" y="14" width="4" height="4" fill="#7b2ff7" />
      <rect x="14" y="18" width="4" height="4" fill="#7b2ff7" />
      <rect x="22" y="18" width="4" height="4" fill="#7b2ff7" />
      <rect x="18" y="22" width="4" height="4" fill="#7b2ff7" />

      {/* Text: COULEUR JAUNE */}
      <text
        x="48"
        y="16"
        fontFamily="var(--font-pixel), monospace"
        fontSize="7"
        fill="#00f5d4"
        letterSpacing="1"
      >
        COULEUR
      </text>
      <text
        x="48"
        y="30"
        fontFamily="var(--font-pixel), monospace"
        fontSize="7"
        fill="#f72585"
        letterSpacing="1"
      >
        JAUNE
      </text>

      {/* Small pixel accents */}
      <rect x="148" y="8" width="3" height="3" fill="#7b2ff7" opacity="0.6" />
      <rect x="152" y="12" width="3" height="3" fill="#00f5d4" opacity="0.4" />
      <rect x="148" y="26" width="3" height="3" fill="#f72585" opacity="0.5" />
    </svg>
  );
}
