import network from '../assets/delivery-network-illustration.svg'
import { AnimatedIllustration } from './AnimatedIllustration'
import { CheckIcon } from './CheckIcon'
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
        <DisplayHeading id="businesses-title" lines={['Run it all from', 'one place']} />
        <p className="mt-2.75 text-[17px] leading-7 lg:text-[19px] lg:leading-7.5">
          Your business at the centre, <br />
          every delivery in view.
        </p>
        <ul className="mt-6 flex flex-col gap-3 text-[17px] leading-6 font-semibold">
          {points.map((point) => (
            <li key={point} className="flex gap-3">
              <CheckIcon />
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
