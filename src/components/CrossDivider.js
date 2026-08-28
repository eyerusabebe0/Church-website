import React from 'react';

function CrossDivider({ variant = 'default' }) {
  return (
    <div className={`cross-divider ${variant === 'footer' ? 'cross-divider--footer' : ''}`}>
      <span className="cross-divider__line" />
      <svg
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <g stroke={variant === 'footer' ? '#d4af37' : '#b8860b'} strokeWidth="1.4">
          <path d="M15 2 L15 28 M2 15 L28 15" strokeLinecap="round" />
          <path d="M15 2 C12 6 12 9 15 11 C18 9 18 6 15 2Z" fill={variant === 'footer' ? '#d4af37' : '#b8860b'} stroke="none" />
          <circle cx="15" cy="15" r="4" />
        </g>
      </svg>
      <span className="cross-divider__line" />
    </div>
  );
}

export default CrossDivider;