export function LogoMark({ className = "h-12 w-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <rect width="48" height="48" fill="#9d1c2e" />
      <rect x="7" y="7" width="34" height="34" stroke="#f5c400" strokeWidth="2.5" />
      <circle cx="24" cy="22" r="8" stroke="#fffcf7" strokeWidth="2" />
      <path d="M24 14.5v15M16.5 22h15" stroke="#fffcf7" strokeWidth="2" />
      <path d="M12 36.5h24" stroke="#f5c400" strokeWidth="2.5" />
    </svg>
  );
}
