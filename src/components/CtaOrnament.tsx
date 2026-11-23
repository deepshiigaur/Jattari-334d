type CtaOrnamentProps = {
  className?: string;
};

export function CtaOrnament({ className = '' }: CtaOrnamentProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 1600 520"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="2">
        <circle cx="70" cy="130" r="115" opacity="0.35" />
        <circle cx="1390" cy="355" r="155" opacity="0.2" />
        <rect
          x="720"
          y="205"
          width="150"
          height="150"
          transform="rotate(38 795 280)"
          opacity="0.2"
        />
      </g>
    </svg>
  );
}
