import Link from 'next/link'
import backdrop from '../assets/hero-backdrop-tile.svg'
import city from '../assets/hero-city-tile.svg'
import rider from '../assets/illustration-delivery-rider.svg'
import { AnimatedIllustration } from './AnimatedIllustration'
import { DisplayHeading } from './DisplayHeading'
import { SignUpLink } from './SignUpLink'

type HeroProps = {
  /** At most as wide as "to doorstep", which is what the type size allows. */
  lines: [string, string]
  /** Says plainly what Rydle is, for people and search engines alike. */
  lead: string
  children: React.ReactNode
}

export function Hero({ lines, lead, children }: HeroProps) {
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="relative min-h-165 bg-brand px-gutter pt-10 lg:min-h-200 lg:pt-15"
      >
        {/* Two layers of city going by, the far one slower. */}
        <div aria-hidden className="absolute inset-0 overflow-hidden">
          <div
            className="scenery bottom-0 h-62.5 [--duration:72s] [--tile:1610px]"
            style={{ backgroundImage: `url("${backdrop.src}")` }}
          />
          <div
            className="scenery bottom-0 h-47.5 [--duration:21.5s] [--offset:91px] [--tile:1701px]"
            style={{ backgroundImage: `url("${city.src}")` }}
          />
        </div>

        <div className="relative">
          <DisplayHeading
            as="h1"
            id="hero-title"
            lines={lines}
            className="display-hero"
          />
          <p className="mt-3 max-w-100 text-[17px] leading-7 font-bold lg:mt-2 lg:text-[19px] lg:leading-7.5">
            {lead}
          </p>
          <p className="mt-2 max-w-93 text-[17px] leading-7 font-medium lg:text-[19px] lg:leading-7.5">
            {children}
          </p>
          <div className="mt-6 flex flex-wrap gap-2 sm:gap-3 max-sm:*:h-12 max-sm:*:w-auto max-sm:*:px-5 max-sm:*:text-[15px]">
            <SignUpLink />
            <Link
              href="/pricing"
              className="flex h-15 items-center justify-center rounded-full border-2 border-ink px-8 text-[17px] font-bold transition-colors hover:bg-ink hover:text-white focus-visible:outline-ink"
            >
              View pricing
            </Link>
          </div>
        </div>

        {/* The wheels hang 20px over the road below, hence the z-index. */}
        <div className="absolute right-5 -bottom-3 z-10 w-62.5 sm:right-[max(20px,calc(var(--spacing-gutter)+3cqw))] lg:right-[calc(var(--spacing-gutter)+107px)] lg:-bottom-5 lg:w-104">
          <span aria-hidden className="speed-line top-[19%] right-[94%] w-[19%]" />
          <span
            aria-hidden
            className="speed-line top-[52%] right-full w-[26%] [animation-delay:-0.6s]"
          />
          <span
            aria-hidden
            className="speed-line top-[74%] right-[97%] w-[15%] [animation-delay:-0.3s]"
          />
          <AnimatedIllustration
            src={rider}
            loading="eager"
            alt="Delivery rider on a scooter"
            width={416}
            height={336}
            className="relative h-auto w-full"
          />
        </div>
      </section>

      <div aria-hidden className="relative h-25 overflow-hidden bg-ink">
        <div className="lane-markings scenery top-11.75 h-1.5 [--duration:0.7s] [--offset:-17px] [--tile:160px]" />
      </div>
    </>
  )
}
