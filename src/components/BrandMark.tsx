interface BrandMarkProps {
  className?: string;
  color?: string;
}

/**
 * Minimalist traditional lotus & tulsi-bud emblem for Shreeji Satvik Rasoi.
 */
export function BrandMark({ className = 'w-7 h-7', color = 'currentColor' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Center lotus petal / tulsi flame */}
      <path
        d="M18 5C14.8 9.6 13.5 14 13.5 18.2C13.5 21.6 15.5 24 18 25C20.5 24 22.5 21.6 22.5 18.2C22.5 14 21.2 9.6 18 5Z"
        stroke={color}
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      {/* Left inner petal */}
      <path
        d="M13.8 19.8C10.6 18.2 8.2 15.6 7 12.2C9.8 12.4 12.4 13.6 14 15.5"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right inner petal */}
      <path
        d="M22.2 19.8C25.4 18.2 27.8 15.6 29 12.2C26.2 12.4 23.6 13.6 22 15.5"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Brass thali / diya base arc */}
      <path
        d="M7 24.5C9.8 27.6 13.6 29.2 18 29.2C22.4 29.2 26.2 27.6 29 24.5"
        stroke={color}
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      {/* Small base line */}
      <path d="M13 31.8H23" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
