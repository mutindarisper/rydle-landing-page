import network from '../assets/delivery-network-illustration.svg'
import { AnimatedIllustration } from './AnimatedIllustration'
import { DisplayHeading } from './DisplayHeading'

const points = [
  'Assign orders to online riders',
  'Follow active deliveries live',
  'Send customers a tracking link',
]

export function BusinessSection() {
  return (
    <section
      id="businesses"
      aria-labelledby="businesses-title"
      className="flex flex-col gap-10 px-gutter py-16 lg:flex-row lg:items-center lg:justify-between lg:py-24"
    >
      <div className="shrink-0">
        <DisplayHeading id="businesses-title" lines={['Run it all from', 'one place.']} />
        <p className="mt-[11px] text-[17px] leading-7 lg:text-[19px] lg:leading-7.5">
          Your business at the centre, <br />
          every delivery in view.
        </p>
        <ul className="mt-6 flex flex-col gap-3 text-[17px] leading-6 font-semibold">
          {points.map((point) => (
            <li key={point} className="flex gap-3">
              <svg
                aria-hidden
                width={24}
                height={24}
                viewBox="0 0 24 24"
                fill="none"
                className="shrink-0"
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
              {point}
            </li>
          ))}
        </ul>
      </div>
      <AnimatedIllustration
        src={network}
        alt="Delivery network connecting a business and customers"
        width={685}
        height={534}
        className="h-auto w-full min-w-0 rounded-3xl lg:w-[53.7%]"
      />
    </section>
  )
}
