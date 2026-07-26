// Nette lokale placeholder-illustraties (geen echte productfoto's).
// Vaste 4:3 verhouding zodat echte foto's later 1-op-1 vervangbaar zijn.

import React from "react";

type Props = { variant: string; className?: string; rounded?: boolean };

function Plane({ variant }: { variant: string }) {
  switch (variant) {
    case "warbird":
      return (
        <g>
          <ellipse cx="120" cy="70" rx="86" ry="12" fill="#3b5876" />
          <path d="M40 70 q80 -30 160 0 q-80 30 -160 0 Z" fill="#5b7896" />
          <path d="M120 70 l60 0 q26 0 30 6 l-30 6 l-60 0 Z" fill="#0A3A6B" />
          <path d="M188 64 l26 -16 l5 4 l-18 18 Z" fill="#8fb9e6" />
          <circle cx="50" cy="70" r="8" fill="#F15A24" />
          <rect x="46" y="55" width="4" height="30" rx="2" fill="#05264A" />
        </g>
      );
    case "glider":
      return (
        <g>
          <rect x="18" y="66" width="204" height="5" rx="2.5" fill="#0A3A6B" />
          <ellipse cx="120" cy="68" rx="58" ry="9" fill="#168A3F" />
          <rect x="150" y="50" width="34" height="4" rx="2" fill="#8fb9e6" transform="rotate(-6 167 52)" />
          <path d="M178 60 l16 -16 l4 3 l-10 17 Z" fill="#0A3A6B" />
          <circle cx="66" cy="68" r="6" fill="#F15A24" />
        </g>
      );
    case "jet":
      return (
        <g>
          <path d="M28 68 L150 60 L206 66 L214 70 L206 74 L150 80 L28 72 Z" fill="#5b7896" />
          <path d="M96 66 L140 34 L150 36 L128 66 Z" fill="#0E4C86" />
          <path d="M96 74 L140 106 L150 104 L128 74 Z" fill="#0E4C86" />
          <path d="M182 62 L206 44 L210 48 L196 66 Z" fill="#8fb9e6" />
          <circle cx="40" cy="70" r="6" fill="#F15A24" />
        </g>
      );
    case "stunt":
      return (
        <g>
          <ellipse cx="120" cy="70" rx="78" ry="10" fill="#7656C9" />
          <path d="M50 70 q70 -26 140 0 q-70 26 -140 0 Z" fill="#8f74d6" />
          <path d="M120 70 l56 0 q22 0 26 6 l-26 6 l-56 0 Z" fill="#0A3A6B" />
          <path d="M184 64 l24 -15 l4 4 l-16 17 Z" fill="#EAF4FC" />
          <circle cx="54" cy="70" r="7" fill="#F15A24" />
        </g>
      );
    case "scale":
      return (
        <g>
          <ellipse cx="120" cy="70" rx="84" ry="11" fill="#4a6076" />
          <path d="M44 60 q76 -20 152 0 q-76 18 -152 0 Z" fill="#6b8298" />
          <path d="M44 80 q76 20 152 0 q-76 -18 -152 0 Z" fill="#5b7288" />
          <path d="M120 70 l58 0 q24 0 28 6 l-28 6 l-58 0 Z" fill="#0A3A6B" />
          <circle cx="52" cy="70" r="8" fill="#F15A24" />
        </g>
      );
    case "parts":
      return (
        <g>
          <rect x="66" y="48" width="108" height="44" rx="8" fill="#0A3A6B" />
          <rect x="78" y="58" width="54" height="11" rx="3" fill="#9db8d6" />
          <rect x="78" y="74" width="36" height="8" rx="3" fill="#5b7896" />
          <circle cx="150" cy="70" r="13" fill="#168A3F" />
          <path d="M150 62 l0 16 M142 70 l16 0" stroke="#fff" strokeWidth="3" />
        </g>
      );
    default: // trainer
      return (
        <g>
          <rect x="34" y="32" width="150" height="7" rx="3" fill="#0E4C86" />
          <ellipse cx="120" cy="72" rx="70" ry="14" fill="#0A3A6B" />
          <rect x="112" y="39" width="16" height="33" fill="#9db8d6" />
          <path d="M180 66 q34 2 40 6 q-6 6 -40 8 Z" fill="#8fb9e6" />
          <path d="M186 60 l24 -14 l4 4 l-16 16 Z" fill="#0E4C86" />
          <circle cx="52" cy="72" r="7" fill="#F15A24" />
          <ellipse cx="120" cy="88" rx="34" ry="6" fill="#c9def7" />
        </g>
      );
  }
}

export default function PlaneImage({ variant, className = "", rounded = false }: Props) {
  return (
    <div className={`relative w-full ${className}`} style={{ aspectRatio: "4 / 3" }}>
      <svg
        viewBox="0 0 240 180"
        role="img"
        aria-label="Voorbeeldillustratie"
        className={`absolute inset-0 h-full w-full ${rounded ? "rounded-t-card" : ""}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={`sky-${variant}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#dcecff" />
            <stop offset="1" stopColor="#f2f7fc" />
          </linearGradient>
        </defs>
        <rect width="240" height="180" fill={`url(#sky-${variant})`} />
        <ellipse cx="120" cy="150" rx="150" ry="26" fill="#e7eef7" />
        <g transform="translate(0,26)">
          <Plane variant={variant} />
        </g>
      </svg>
    </div>
  );
}
