'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import logo from '../assets/logo-rydle.svg'
import { links } from '../lib/links'

// Every page has its own FAQs, and all but the pricing page have the demo.
const navItems = [
  { label: 'How it works', href: '#demo' },
  { label: 'Businesses', href: '/#businesses' },
  { label: 'Riders', href: '/#riders' },
  { label: 'Customers', href: '/#customers' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'FAQs', href: '#faqs' },
]

const ctaClasses =
  'items-center justify-center rounded-full bg-brand text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline-ink'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header
      className="relative z-20 flex h-18 items-center justify-between bg-paper px-gutter"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setIsOpen(false)
      }}
    >
      <Link href="/" className="shrink-0">
        <Image src={logo} alt="Rydle" width={168} height={44} loading="eager" />
      </Link>

      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="main-nav"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Menu"
        className="order-last -mr-2.5 flex size-11 cursor-pointer items-center justify-center lg:hidden"
      >
        <svg
          aria-hidden
          width={24}
          height={24}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.25}
          strokeLinecap="round"
        >
          <path d={isOpen ? 'M6 6l12 12M18 6L6 18' : 'M4 6h16M4 12h16M4 18h16'} />
        </svg>
      </button>

      <nav
        id="main-nav"
        aria-label="Main navigation"
        className={`${isOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col lg:ml-auto border-t border-rule bg-paper px-gutter py-3 shadow-lg lg:static lg:flex lg:flex-row lg:gap-6 lg:border-0 lg:p-0 lg:shadow-none`}
      >
        {navItems.map(({ label, href }) => (
          <Link
            key={label}
            href={href === '#demo' && pathname === '/pricing' ? '/#demo' : href}
            aria-current={href === pathname ? 'page' : undefined}
            onClick={() => setIsOpen(false)}
            className="py-3 text-[15px] leading-4.5 underline-offset-4 hover:underline aria-[current=page]:font-bold"
          >
            {label}
          </Link>
        ))}
        <a href={links.signUp} className={`my-3 flex h-13 text-[17px] min-[360px]:hidden ${ctaClasses}`}>
          Get started
        </a>
      </nav>

      {/* Stays in the bar on phones too, except the narrowest, where only the
          one in the menu fits. */}
      <a
        href={links.signUp}
        className={`ml-auto hidden h-11 px-4 text-[15px] whitespace-nowrap min-[360px]:flex lg:ml-6 lg:px-5 ${ctaClasses}`}
      >
        Get started
      </a>
    </header>
  )
}
