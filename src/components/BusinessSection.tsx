import Image from 'next/image'
import network from '../assets/delivery-network-illustration.svg'
import { DisplayHeading } from './DisplayHeading'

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
      </div>
      <Image
        src={network}
        alt="Delivery network connecting a business and customers"
        width={685}
        height={534}
        className="h-auto w-full min-w-0 rounded-3xl lg:w-[53.7%]"
      />
    </section>
  )
}
