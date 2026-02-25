import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * LANTERN — Dark/Light mode toggle component
 * Clicking the lantern calls the backend to persist the theme
 * and immediately updates the DOM.
 */
export default function Lantern() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';
  const [clicking, setClicking] = useState(false);

  const handleClick = async () => {
    setClicking(true);
    await toggleTheme();
    setTimeout(() => setClicking(false), 600);
  };

  return (
    <button
      className="lantern-toggle"
      onClick={handleClick}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={isDark ? 'Light the room' : 'Dim the lantern'}
    >
      <span className="lantern-label">{isDark ? 'Light' : 'Dim'}</span>

      <div className={`lantern-svg-wrap ${clicking ? 'clicking' : ''} ${isDark ? 'dark' : 'light'}`}>
        <svg
          width="38"
          height="54"
          viewBox="0 0 38 54"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="lantern-svg"
        >
          {/* Cord */}
          <line x1="19" y1="0" x2="19" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
          {/* Top cap */}
          <rect x="8" y="7" width="22" height="5" rx="1.5" fill="currentColor" opacity="0.7" />
          {/* Body */}
          <rect x="10" y="12" width="18" height="26" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.8" />
          {/* Vertical bars */}
          <line x1="19" y1="12" x2="19" y2="38" stroke="currentColor" strokeWidth="0.8" opacity="0.3" />
          {/* Flame (visible in dark mode, faded in light) */}
          <ellipse
            cx="19"
            cy="26"
            rx={isDark ? '5' : '3.5'}
            ry={isDark ? '7' : '5'}
            fill={isDark ? '#e8c97e' : '#d4a853'}
            opacity={isDark ? 1 : 0.5}
            className="flame-ellipse"
          />
          <ellipse
            cx="19"
            cy="27"
            rx={isDark ? '3' : '2'}
            ry={isDark ? '4' : '3'}
            fill={isDark ? '#c8602a' : '#b07030'}
            opacity={isDark ? 0.8 : 0.3}
            className="flame-core"
          />
          {/* Glow ring (dark only) */}
          {isDark && (
            <ellipse cx="19" cy="26" rx="9" ry="11" fill="#e8c97e" opacity="0.06" className="glow-ring" />
          )}
          {/* Bottom cap */}
          <rect x="8" y="38" width="22" height="5" rx="1.5" fill="currentColor" opacity="0.7" />
          {/* Hook */}
          <path d="M19 43 Q19 50 19 54" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
        </svg>
      </div>

      <style>{`
        .lantern-toggle {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          background: none;
          border: 1px solid var(--border);
          border-radius: 30px;
          padding: 0.4rem 1rem 0.4rem 0.7rem;
          cursor: pointer;
          color: var(--gold);
          transition: border-color 0.3s, background 0.3s, color 0.3s;
          font-family: 'Cinzel Decorative', serif;
          font-size: 0.55rem;
          letter-spacing: 0.3em;
        }
        .lantern-toggle:hover {
          border-color: var(--border-hover);
          background: var(--bg-card);
        }
        .lantern-label { color: var(--text-secondary); }
        .lantern-svg-wrap {
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          animation: lantern-sway 4s ease-in-out infinite;
          transform-origin: top center;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .lantern-svg-wrap.clicking {
          animation: lantern-click 0.5s ease;
        }
        @keyframes lantern-sway {
          0%, 100% { transform: rotate(-2deg); }
          50% { transform: rotate(2deg); }
        }
        @keyframes lantern-click {
          0% { transform: scale(1) rotate(0deg); }
          30% { transform: scale(0.85) rotate(-10deg); }
          60% { transform: scale(1.1) rotate(8deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        .flame-ellipse {
          animation: flame-flicker 1.5s ease-in-out infinite alternate;
        }
        @keyframes flame-flicker {
          0% { transform-origin: 19px 34px; transform: scaleX(1) scaleY(1); opacity: 1; }
          100% { transform-origin: 19px 34px; transform: scaleX(0.85) scaleY(1.1); opacity: 0.9; }
        }
        .glow-ring { animation: glow-pulse 2s ease-in-out infinite alternate; }
        @keyframes glow-pulse {
          from { opacity: 0.04; }
          to { opacity: 0.12; }
        }
      `}</style>
    </button>
  );
}
