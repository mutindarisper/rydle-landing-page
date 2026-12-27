export function CheckIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      className={`shrink-0 ${className}`}
    >
      <circle cx={12} cy={12} r={12} className="fill-brand" />
      <path
        d="M7 12.5l3.5 3.5L17 9"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-ink"
      />
    </svg>
  )
}
