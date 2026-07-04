import React from 'react';

const TruveraLogo = ({ className = '', size = 220, showTagline = true }) => {
  const height = Math.round((size * 300) / 400);

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 400 300"
      className={className}
      role="img"
      aria-label="Truvera logo"
    >
      <defs>
        <linearGradient id="truvera-cap" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#0A192F" />
          <stop offset="100%" stopColor="#112240" />
        </linearGradient>
      </defs>

      {/* Cap */}
      <polygon points="200,40 320,90 200,140 80,90" fill="url(#truvera-cap)" />
      <path
        d="M120 100 Q200 70 280 100 L280 135 Q200 110 120 135 Z"
        fill="#0A192F"
      />

      {/* Tassel */}
      <line x1="118" y1="96" x2="118" y2="150" stroke="#0A192F" strokeWidth="6" />
      <circle cx="118" cy="164" r="10" fill="#0A192F" />

      {/* Divider line */}
      <line x1="120" y1="190" x2="280" y2="190" stroke="#0A192F" strokeWidth="3" />

      {/* Brand text */}
      <text
        x="200"
        y="235"
        textAnchor="middle"
        fontSize="52"
        fontFamily="Georgia, 'Times New Roman', serif"
        fill="#0A192F"
      >
        Truvera
      </text>

      {/* Underline */}
      <path d="M120 252 Q200 270 280 252" stroke="#0A192F" strokeWidth="3" fill="none" />

      {showTagline && (
        <text
          x="200"
          y="285"
          textAnchor="middle"
          fontSize="18"
          fontFamily="'Segoe Script', 'Brush Script MT', cursive"
          fill="#0A192F"
        >
          hire with confidence
        </text>
      )}
    </svg>
  );
};

export default TruveraLogo;
