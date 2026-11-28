import React from 'react';

interface BrandLogoProps {
  className?: string;
  forceWhite?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  forceWhite = false,
}) => {
  const colorClass = forceWhite
    ? 'text-white'
    : 'text-slate-900 dark:text-white';

  return (
    <div
      className={`inline-flex items-center gap-2.5 select-none transition-colors ${colorClass} ${className}`}
    >
      {/* Ícono vectorial de bolsa con estela de velocidad */}
      <svg
        viewBox="0 0 112 86"
        fill="currentColor"
        className="h-8 w-auto shrink-0"
        aria-hidden="true"
      >
        {/* Líneas de velocidad (izquierda) */}
        <rect x="20" y="22" width="11" height="6.5" rx="3.25" />
        <rect x="5" y="33" width="23" height="6.5" rx="3.25" />
        <rect x="15" y="44" width="14" height="6.5" rx="3.25" />
        <rect x="1" y="55" width="25" height="6.5" rx="3.25" />
        <rect x="11" y="66" width="13" height="6.5" rx="3.25" />

        {/* Asa superior de la bolsa */}
        <path
          d="M47 24V17.5C47 11.1487 52.1487 6 58.5 6C64.8513 6 70 11.1487 70 17.5V24"
          fill="none"
          stroke="currentColor"
          strokeWidth="5.5"
          strokeLinecap="round"
        />

        {/* Cuerpo principal de la bolsa */}
        <path d="M35 23.5H75.5L81.5 74.5C81.9 77.7 79.4 80.5 76.2 80.5H33.5C30.2 80.5 27.6 77.7 28 74.4L35 23.5Z" />

        {/* Cara lateral de profundidad */}
        <path
          d="M78.5 23.5H84.5L91.5 72.5C91.9 75.5 89.6 78.5 86.5 78.5H82.5L78.5 23.5Z"
          opacity="0.82"
        />
      </svg>

      {/* Marca DLU STORE */}
      <span className="font-black tracking-tight text-xl leading-none">
        DLU <span className="font-extrabold">STORE</span>
      </span>
    </div>
  );
};