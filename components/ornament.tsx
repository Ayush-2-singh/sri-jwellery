export function Ornament({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 32"
      fill="none"
      aria-hidden="true"
      className={className}
      stroke="currentColor"
      strokeWidth="0.9"
    >
      <path d="M24 2.5c3.6 4.2 6.6 8.6 9.4 13.5-2.8 4.9-5.8 9.3-9.4 13.5-3.6-4.2-6.6-8.6-9.4-13.5C17.4 11.1 20.4 6.7 24 2.5Z" />
      <path d="M24 2.5v27" opacity="0.5" />
      <circle cx="6" cy="16" r="1.4" />
      <circle cx="42" cy="16" r="1.4" />
      <path d="M9 16h3.6M35.4 16H39" opacity="0.6" />
    </svg>
  );
}

export function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 text-gold/70" aria-hidden="true">
      <span className="h-px w-16 hairline" />
      <Ornament className="w-8" />
      <span className="h-px w-16 hairline" />
    </div>
  );
}
