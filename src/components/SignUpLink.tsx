import { links } from '../lib/links'

export function SignUpLink({ className = '' }: { className?: string }) {
  return (
    <a
      href={links.signUp}
      className={`flex h-15 w-59.5 items-center justify-center rounded-lg bg-ink text-[17px] font-bold text-white transition-colors hover:bg-panel focus-visible:outline-ink ${className}`}
    >
      Create your account
    </a>
  )
}
