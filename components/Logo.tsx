
import React from 'react';

export const Logo: React.FC<{ className?: string; textColor?: string }> = ({ className = '', textColor = '#1e3a8a' }) => (
  <div className={`flex items-center justify-center ${className}`}>
    <svg viewBox="0 0 420 220" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sunGradient" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#f97316" /> {/* orange-500 */}
          <stop offset="100%" stopColor="#f59e0b" /> {/* amber-500 */}
        </linearGradient>
        <linearGradient id="panelGradient" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#3b82f6" /> {/* blue-500 */}
          <stop offset="100%" stopColor="#1e3a8a" /> {/* blue-900 */}
        </linearGradient>
      </defs>

      {/* Sun and Flames */}
      <g>
        <path d="M165 95 A 45 45 0 0 1 255 95" fill="url(#sunGradient)" />
        <path d="M210 50 C 190 45, 185 20, 210 5 C 235 20, 230 45, 210 50Z" fill="url(#sunGradient)" />
        <path d="M185 55 C 170 45, 165 15, 180 15 C 190 30, 190 45, 185 55Z" fill="url(#sunGradient)" />
        <path d="M235 55 C 250 45, 255 15, 240 15 C 230 30, 230 45, 235 55Z" fill="url(#sunGradient)" />
        <path d="M160 75 C 140 65, 135 40, 145 30 C 155 45, 160 60, 160 75Z" fill="url(#sunGradient)" />
        <path d="M260 75 C 280 65, 285 40, 275 30 C 265 45, 260 60, 260 75Z" fill="url(#sunGradient)" />
        <path d="M153 92 C 145 85, 130 75, 130 65 C 135 75, 145 85, 153 92Z" fill="url(#sunGradient)" />
        <path d="M267 92 C 275 85, 290 75, 290 65 C 285 75, 275 85, 267 92Z" fill="url(#sunGradient)" />
      </g>
      
      {/* Obscuring shape for correct layering */}
      <path d="M40 100 L210 55 L380 100 L210 115 Z" fill="white" />
      
      {/* Solar Panels */}
      <g>
        <path d="M40 100 L210 55 L380 100 L210 115 Z" fill="url(#panelGradient)" />
         <g stroke="white" strokeOpacity="0.3" strokeWidth="1.5">
            <line x1="88" y1="86.5" x2="332" y2="86.5" />
            <line x1="137" y1="73" x2="283" y2="73" />
            <line x1="210" y1="55" x2="210" y2="115" />
            <line x1="150" y1="55" transform="translate(0, 4) scale(1, 0.93)" x2="150" y2="115" />
            <line x1="90" y1="55" transform="translate(0, 8) scale(1, 0.86)" x2="90" y2="115" />
            <line x1="270" y1="55" transform="translate(0, 4) scale(1, 0.93)" x2="270" y2="115" />
            <line x1="330" y1="55" transform="translate(0, 8) scale(1, 0.86)" x2="330" y2="115" />
          </g>
      </g>

      {/* Text */}
      <text 
        x="210" y="165" 
        fontFamily="'Arial Black', 'Impact', sans-serif"
        fontSize="52"
        fontWeight="900"
        fill={textColor}
        textAnchor="middle"
        letterSpacing="-1"
        transform="skewX(-10)"
      >
        SOLAR EDY
      </text>
      <text 
        x="210" y="190" 
        fontFamily="'Arial', sans-serif" 
        fontSize="16"
        fontWeight="normal"
        fill={textColor}
        textAnchor="middle"
        letterSpacing="4"
      >
        ENERGIA SOLAR
      </text>
    </svg>
  </div>
);
