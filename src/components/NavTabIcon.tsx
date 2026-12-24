import React from 'react';
import { AppMode } from '../types/trace';

interface NavTabIconProps {
  id: AppMode;
  className?: string;
}

/**
 * Hand-crafted 16x16 inline SVG icons with individually targetable sub-parts
 * so each navbar tab runs its own unique animation in Light (Sunday Comic)
 * and Dark (Vintage Blueprint Lab) modes.
 */
export const NavTabIcon: React.FC<NavTabIconProps> = ({ id, className = 'w-4 h-4 shrink-0' }) => {
  switch (id) {
    case 'topics':
      return (
        <svg
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`nt-icon nt-icon-topics ${className}`}
          aria-hidden="true"
        >
          {/* Left open page */}
          <path
            className="nt-book-left"
            d="M2.2 4.2 C4.6 3.5 7 3.8 9 5.1 V14.8 C7 13.5 4.6 13.2 2.2 13.9 Z"
          />
          {/* Right open page */}
          <path
            className="nt-book-right"
            d="M15.8 4.2 C13.4 3.5 11 3.8 9 5.1 V14.8 C11 13.5 13.4 13.2 15.8 13.9 Z"
          />
          {/* Flipping inner sheet */}
          <path
            className="nt-book-flip"
            d="M9 5.1 C10.8 4 12.8 3.9 14.3 4.3 V13.1 C12.8 12.7 10.8 12.9 9 14"
            strokeWidth="1.25"
            opacity="0.7"
          />
          {/* Tiny ink text lines / blueprint scan */}
          <line className="nt-book-line nt-book-line-1" x1="4.1" y1="7.4" x2="7" y2="7.7" strokeWidth="1.15" />
          <line className="nt-book-line nt-book-line-2" x1="4.1" y1="10" x2="7" y2="10.3" strokeWidth="1.15" />
          <line className="nt-book-bookmark" x1="12.4" y1="4.1" x2="12.4" y2="7.5" strokeWidth="1.6" />
        </svg>
      );

    case 'lab':
      return (
        <svg
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`nt-icon nt-icon-lab ${className}`}
          aria-hidden="true"
        >
          {/* Floating fizz bubbles */}
          <circle className="nt-bubble nt-bubble-1" cx="7.9" cy="4.2" r="1.05" fill="currentColor" stroke="none" />
          <circle className="nt-bubble nt-bubble-2" cx="10.6" cy="2.6" r="0.85" fill="currentColor" stroke="none" />
          <circle className="nt-bubble nt-bubble-3" cx="9.2" cy="8.2" r="0.8" fill="currentColor" stroke="none" />
          {/* Flask liquid meniscus */}
          <path
            className="nt-flask-liquid"
            d="M4.6 11.7 H13.4 L14.4 13.7 C14.8 14.5 14.2 15.4 13.3 15.4 H4.7 C3.8 15.4 3.2 14.5 3.6 13.7 Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="none"
          />
          {/* Flask body & rim */}
          <g className="nt-flask-body">
            <path d="M6.4 3 H11.6" />
            <path d="M7.3 3 V7.1 L3.5 13.6 C3.1 14.4 3.7 15.4 4.6 15.4 H13.4 C14.3 15.4 14.9 14.4 14.5 13.6 L10.7 7.1 V3" />
            <line className="nt-flask-wave" x1="5" y1="11.6" x2="13" y2="11.6" strokeWidth="1.2" opacity="0.7" />
          </g>
        </svg>
      );

    case 'studio':
      return (
        <svg
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`nt-icon nt-icon-studio ${className}`}
          aria-hidden="true"
        >
          {/* Ink stroke trail drawn under nib */}
          <path
            className="nt-pen-trail"
            d="M2.2 15.5 Q6.2 13.6 9.6 15.4 T15.8 14.4"
            strokeWidth="1.35"
            pathLength="100"
          />
          {/* Pen nib body */}
          <g className="nt-pen-nib">
            <path d="M11.6 2.8 L15.2 6.4 L10.9 10.7 L5.2 12.8 L7.3 7.1 Z" />
            <line x1="5.2" y1="12.8" x2="8.8" y2="9.2" strokeWidth="1.35" />
            <circle className="nt-pen-eye" cx="9.6" cy="8.4" r="1.05" fill="currentColor" stroke="none" />
          </g>
          {/* Tip spark / ink dot */}
          <circle className="nt-pen-dot" cx="4.5" cy="13.8" r="1.1" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'games':
      return (
        <svg
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`nt-icon nt-icon-games ${className}`}
          aria-hidden="true"
        >
          <g className="nt-pad-body">
            {/* Controller silhouette */}
            <path d="M4.8 5.8 H13.2 C15.1 5.8 16.2 7.4 15.9 9.5 L15.4 12.6 C15.2 13.9 13.9 14.6 12.8 13.9 L10.8 12.4 H7.2 L5.2 13.9 C4.1 14.6 2.8 13.9 2.6 12.6 L2.1 9.5 C1.8 7.4 2.9 5.8 4.8 5.8 Z" />
            {/* D-pad */}
            <g className="nt-pad-dpad">
              <line x1="5.8" y1="7.9" x2="5.8" y2="10.9" strokeWidth="1.5" />
              <line x1="4.3" y1="9.4" x2="7.3" y2="9.4" strokeWidth="1.5" />
            </g>
            {/* Action buttons */}
            <circle className="nt-pad-btn nt-pad-btn-a" cx="12.1" cy="8.3" r="0.95" fill="currentColor" stroke="none" />
            <circle className="nt-pad-btn nt-pad-btn-b" cx="10.8" cy="10.1" r="0.95" fill="currentColor" stroke="none" />
            {/* Blueprint radar ping ring */}
            <circle className="nt-pad-ping" cx="11.5" cy="9.2" r="2.2" strokeWidth="0.9" opacity="0" />
          </g>
        </svg>
      );

    case 'patterns':
      return (
        <svg
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`nt-icon nt-icon-patterns ${className}`}
          aria-hidden="true"
        >
          <rect className="nt-grid-cell nt-grid-1" x="2.6" y="2.6" width="5.2" height="5.2" rx="1.2" />
          <rect className="nt-grid-cell nt-grid-2" x="10.2" y="2.6" width="5.2" height="5.2" rx="1.2" />
          <rect className="nt-grid-cell nt-grid-3" x="10.2" y="10.2" width="5.2" height="5.2" rx="1.2" />
          <rect className="nt-grid-cell nt-grid-4" x="2.6" y="10.2" width="5.2" height="5.2" rx="1.2" />
        </svg>
      );

    case 'oops':
      return (
        <svg
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`nt-icon nt-icon-oops ${className}`}
          aria-hidden="true"
        >
          <g className="nt-cube-body">
            {/* Top face */}
            <path className="nt-cube-top" d="M9 2.3 L14.9 5.6 L9 9 L3.1 5.6 Z" fill="currentColor" fillOpacity="0.16" />
            {/* Left face */}
            <path className="nt-cube-left" d="M3.1 5.6 L9 9 V15.7 L3.1 12.3 Z" fill="currentColor" fillOpacity="0.06" />
            {/* Right face */}
            <path className="nt-cube-right" d="M14.9 5.6 L9 9 V15.7 L14.9 12.3 Z" fill="currentColor" fillOpacity="0.12" />
            {/* Center vertex node */}
            <circle className="nt-cube-node" cx="9" cy="9" r="1.25" fill="currentColor" stroke="none" />
          </g>
          {/* Floating shadow / blueprint base */}
          <ellipse className="nt-cube-shadow" cx="9" cy="16.4" rx="4.2" ry="0.9" fill="currentColor" fillOpacity="0.18" stroke="none" />
        </svg>
      );

    case 'map':
      return (
        <svg
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`nt-icon nt-icon-map ${className}`}
          aria-hidden="true"
        >
          {/* Folded 3-panel expedition map */}
          <g className="nt-map-fold">
            <path d="M2.2 4.6 L6.6 3.1 L11.4 4.8 L15.8 3.2 V13.6 L11.4 15.1 L6.6 13.4 L2.2 14.9 Z" fill="currentColor" fillOpacity="0.08" />
            <line x1="6.6" y1="3.1" x2="6.6" y2="13.4" strokeWidth="1.15" />
            <line x1="11.4" y1="4.8" x2="11.4" y2="15.1" strokeWidth="1.15" />
            <path className="nt-map-route" d="M4.2 11.4 Q6.4 8.2 9 9.5 T13.6 6.6" strokeWidth="1.15" strokeDasharray="2 1.8" />
          </g>
          {/* Bouncing compass pin */}
          <g className="nt-map-pin">
            <circle cx="9" cy="6.6" r="1.4" fill="currentColor" stroke="none" />
          </g>
        </svg>
      );

    case 'cheatsheet':
    default:
      return (
        <svg
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`nt-icon nt-icon-cheatsheet ${className}`}
          aria-hidden="true"
        >
          <g className="nt-sheet-body">
            <path d="M4.2 2.4 H10.8 L14.2 5.8 V15 C14.2 15.5 13.8 15.8 13.3 15.8 H4.2 C3.7 15.8 3.4 15.5 3.4 15 V3.2 C3.4 2.7 3.7 2.4 4.2 2.4 Z" />
            <path className="nt-sheet-fold" d="M10.6 2.4 V6 H14.2" />
            <line className="nt-sheet-line nt-sheet-line-1" x1="5.8" y1="8.4" x2="11.6" y2="8.4" strokeWidth="1.35" pathLength="10" />
            <line className="nt-sheet-line nt-sheet-line-2" x1="5.8" y1="10.9" x2="11.6" y2="10.9" strokeWidth="1.35" pathLength="10" />
            <line className="nt-sheet-line nt-sheet-line-3" x1="5.8" y1="13.4" x2="9.4" y2="13.4" strokeWidth="1.35" pathLength="10" />
            {/* Blueprint scanner bar */}
            <line className="nt-sheet-scan" x1="4.4" y1="7.2" x2="13.2" y2="7.2" strokeWidth="1.2" opacity="0" />
          </g>
        </svg>
      );
  }
};
