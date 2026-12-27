'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import logo from '../assets/logo-rydle.svg'
import { links } from '../lib/links'

const navItems = [
  { label: 'See it work', href: '/#demo' },
  { label: 'Businesses', href: '/#businesses' },
  { label: 'Riders', href: '/#riders' },
  { label: 'Customers', href: '/#customers' },
]

const ctaClasses =
  'items-center justify-center rounded-lg bg-brand font-bold text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline-ink'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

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
        className="order-last -mr-2.5 flex size-11 cursor-pointer items-center justify-center md:hidden"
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
        className={`${isOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col md:ml-auto border-t border-rule bg-paper px-gutter py-3 shadow-lg md:static md:flex md:flex-row md:gap-6 md:border-0 md:p-0 md:shadow-none`}
      >
        {navItems.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            onClick={() => setIsOpen(false)}
            className="py-3 text-[15px] leading-4.5 font-semibold underline-offset-4 hover:underline"
          >
            {label}
          </a>
        ))}
        <a href={links.signUp} className={`my-3 flex h-13 text-[17px] min-[360px]:hidden ${ctaClasses}`}>
          Get started
        </a>
      </nav>

      {/* Stays in the bar on phones too, except the narrowest, where only the
          one in the menu fits. */}
      <a
        href={links.signUp}
        className={`ml-auto hidden h-11 px-4 text-[15px] whitespace-nowrap min-[360px]:flex md:ml-6 md:px-5 ${ctaClasses}`}
      >
        Get started
      </a>
    </header>
  )
}
