interface BrandMarkProps {
  inverted?: boolean;
  className?: string;
}

/** Minimal geometric eye-and-iris emblem rendered as inline SVG. */
export function BrandMark({inverted = false, className = 'h-7 w-7'}: BrandMarkProps) {
  const strokeColor = inverted ? '#F8FAFC' : '#0B2538';
  const irisColor = inverted ? '#7CC4DD' : '#0E6B8A';
  const accentColor = '#B88A3B';

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3.5 18C7.1 11.7 12.1 8.5 18 8.5C23.9 8.5 28.9 11.7 32.5 18C28.9 24.3 23.9 27.5 18 27.5C12.1 27.5 7.1 24.3 3.5 18Z"
        stroke={strokeColor}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="18" r="5.2" stroke={irisColor} strokeWidth="1.8" />
      <circle cx="18" cy="18" r="2.1" fill={accentColor} />
    </svg>
  );
}
