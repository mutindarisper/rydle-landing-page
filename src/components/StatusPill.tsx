const tones = {
  pending: 'bg-app-pending text-app-pending-text',
  active: 'bg-[#e6f2ff] text-[#004a98]',
  done: 'bg-mint text-[#14603a]',
  idle: 'bg-app-neutral text-app-muted',
}

type StatusPillProps = { tone: keyof typeof tones; children: string }

export function StatusPill({ tone, children }: StatusPillProps) {
  return (
    <span
      className={`inline-block rounded-[20px] px-2 py-1.25 text-[11px] leading-3.25 font-bold whitespace-nowrap transition-colors ${tones[tone]}`}
    >
      <span aria-hidden className="mr-0.75 inline-block size-2 rounded-full bg-current" />
      {children}
    </span>
  )
}
