import React from 'react';

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <div className={`flex items-center gap-4 transition-all duration-300 group ${className}`}>
      {/* Symbol R + Arrow */}
      <div className="relative w-12 h-12 md:w-16 md:h-16 shrink-0">
        <svg 
          viewBox="0 0 100 100" 
          className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Grey Ribbon Part (Left Leg) */}
          <path 
            d="M40 38L30 55L38 55L48 38H40Z" 
            fill="#333333" 
            className="transition-colors group-hover:fill-gray-600"
          />
          
          {/* Gold R Spine & Loop */}
          <path 
            d="M38 30H58C65 30 72 36 72 44C72 52 65 58 58 58H45" 
            stroke="#D4AF37" 
            strokeWidth="8" 
            strokeLinecap="butt"
          />
          {/* Gold R Bottom Leg */}
          <path 
            d="M45 58L62 78" 
            stroke="#D4AF37" 
            strokeWidth="8" 
            strokeLinecap="butt"
          />
          
          {/* The Swooping Arrow (cutting through) */}
          <path 
            d="M35 55C45 50 72 38 88 18" 
            stroke="#D4AF37" 
            strokeWidth="4" 
            strokeLinecap="round" 
            fill="none"
          />
          <path 
            d="M88 18L78 20M88 18L85 28" 
            stroke="#D4AF37" 
            strokeWidth="4" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Text Part */}
      <div className="flex flex-col items-start pt-1">
        <div className="flex items-baseline gap-1 text-2xl md:text-3xl font-extrabold tracking-tighter uppercase font-sans">
          <span className="text-gold">EXPORTΛ</span>
          <span className="text-white/90">RUTΛ</span>
        </div>
        <span className="text-[6px] md:text-[8px] uppercase tracking-[0.4em] text-gold font-bold whitespace-nowrap opacity-70 group-hover:opacity-100 transition-opacity">
          CONECTAMOS DESTINOS, ABRIMOS MERCADOS
        </span>
      </div>
    </div>
  );
}
