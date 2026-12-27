import Image from 'next/image'
import Link from 'next/link'
import logo from '../assets/logo-rydle-light.svg'
import { links } from '../lib/links'

export function Footer() {
  const linkClasses = 'underline underline-offset-2 hover:no-underline'

  return (
    <footer className="flex flex-wrap items-center gap-x-[23px] gap-y-4 bg-ink px-gutter py-9 text-[15px] leading-4.5 text-white lg:h-28 lg:py-0">
      <Image src={logo} alt="Rydle" width={153} height={41} />
      <p>© 2026 Rydle</p>
      <div className="flex w-full flex-wrap gap-x-[23px] gap-y-4 md:ml-auto md:w-auto">
        <a href={`mailto:${links.support}`} className={linkClasses}>
          {links.support}
        </a>
        <Link href="/kenya" className={linkClasses}>
          Kenya
        </Link>
        <a href={links.terms} className={linkClasses}>
          Terms of Service
        </a>
        <a href={links.privacy} className={linkClasses}>
          Privacy Policy
        </a>
      </div>
    </footer>
  )
}
