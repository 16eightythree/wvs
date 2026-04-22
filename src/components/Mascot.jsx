import React from 'react'

/**
 * 원본 커스텀 마스코트 (문어/오징어에서 영감받은 오리지널 캐릭터).
 * 라이선스 이슈 없음 — 전적으로 이 프로젝트 전용으로 디자인됨.
 */
export default function Mascot({ size = 96, className = '', floating = true, blink = true, mood = 'happy' }) {
  return (
    <div
      className={`inline-block ${floating ? 'animate-float' : ''} ${className}`}
      style={{ width: size, height: size }}
      aria-hidden
    >
      <svg viewBox="0 0 160 160" width={size} height={size}>
        <defs>
          <radialGradient id={`m-body-${size}`} cx="50%" cy="42%" r="62%">
            <stop offset="0%" stopColor="#ffb49b" />
            <stop offset="60%" stopColor="#ef8b6c" />
            <stop offset="100%" stopColor="#d15a3e" />
          </radialGradient>
          <radialGradient id={`m-cheek-${size}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff8a70" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ff8a70" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="80" cy="140" rx="36" ry="5" fill="#000" opacity="0.08" />

        <g fill={`url(#m-body-${size})`}>
          <path d="M42,96 C34,118 26,124 24,134 C28,132 34,128 40,122 C40,130 38,136 42,140 C46,134 48,126 50,118 Z" />
          <path d="M58,108 C52,126 50,132 54,140 C58,134 60,126 62,120 C64,128 66,132 70,136 C70,126 68,118 66,110 Z" />
          <path d="M94,110 C96,120 98,128 98,136 C102,132 104,126 106,118 C108,126 110,132 114,138 C112,128 110,118 106,108 Z" />
          <path d="M118,96 C120,108 122,116 126,124 C130,120 132,114 132,108 C136,114 140,120 144,122 C142,114 136,108 130,98 Z" />
        </g>

        <path
          d="M36,80 C36,50 56,30 80,30 C104,30 124,50 124,80 C124,98 116,108 104,110 C94,112 86,108 80,108 C74,108 66,112 56,110 C44,108 36,98 36,80 Z"
          fill={`url(#m-body-${size})`}
        />

        <ellipse cx="66" cy="54" rx="18" ry="10" fill="#fff" opacity="0.28" />
        <circle cx="58" cy="80" r="8" fill={`url(#m-cheek-${size})`} />
        <circle cx="102" cy="80" r="8" fill={`url(#m-cheek-${size})`} />

        <g fill="#2b1a13">
          <ellipse cx="68" cy="70" rx="4.5" ry="5.5">
            {blink && (
              <animate attributeName="ry" values="5.5;5.5;0.6;5.5" keyTimes="0;0.92;0.96;1" dur="4.8s" repeatCount="indefinite" />
            )}
          </ellipse>
          <ellipse cx="92" cy="70" rx="4.5" ry="5.5">
            {blink && (
              <animate attributeName="ry" values="5.5;5.5;0.6;5.5" keyTimes="0;0.92;0.96;1" dur="4.8s" repeatCount="indefinite" />
            )}
          </ellipse>
        </g>
        <g fill="#fff">
          <circle cx="69.6" cy="68" r="1.4" />
          <circle cx="93.6" cy="68" r="1.4" />
        </g>

        {mood === 'happy' && (
          <path d="M74,84 Q80,90 86,84" stroke="#2b1a13" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        )}
        {mood === 'excited' && (
          <path d="M72,82 Q80,96 88,82 Z" fill="#2b1a13" />
        )}
        {mood === 'wink' && (
          <>
            <path d="M62,70 L74,70" stroke="#2b1a13" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M74,84 Q80,90 86,84" stroke="#2b1a13" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </>
        )}

        <g fill="#fff" opacity="0.9">
          <path d="M118,44 l2,5 5,2 -5,2 -2,5 -2,-5 -5,-2 5,-2 z" />
          <circle cx="46" cy="40" r="2" />
        </g>
      </svg>
    </div>
  )
}
