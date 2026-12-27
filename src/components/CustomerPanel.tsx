import Image from 'next/image'
import scooterMarker from '../assets/delivery-scooter-marker.svg'
import homeIcon from '../assets/icon-home.svg'
import phoneIcon from '../assets/icon-phone.svg'
import routeMap from '../assets/map-delivery-route-illustration.svg'
import { DisplayHeading } from './DisplayHeading'

export function CustomerPanel() {
  return (
    <section
      id="customers"
      aria-labelledby="customers-title"
      className="bg-mint py-16 pr-gutter pl-gutter lg:pt-[95px] lg:pb-[97px] lg:pl-12"
    >
      <DisplayHeading id="customers-title" lines={['Ask once.', 'See it live.']} />
      <p className="mt-4 max-w-[500px] text-[17px] text-pretty leading-7 lg:text-[19px] lg:leading-7.5">
        Send a tracking link and customers can follow their rider, see how long is left, and call if
        they need to. No app to install.
      </p>

      <div className="max-w-[530px]">
        <p className="mt-10 w-fit rounded-3xl rounded-bl-[4px] bg-white px-6 py-[19px] text-xl leading-7 font-bold sm:text-[23px] lg:mt-10">
          Where’s my order?
        </p>

        <div className="mt-8 ml-auto w-full max-w-[430px] rounded-3xl rounded-br-[4px] bg-ink p-2 text-white lg:mt-12">
          <div
            role="img"
            aria-label="Live map showing the rider on the way to the customer’s home"
            className="relative overflow-hidden rounded-2xl"
          >
            <Image
              src={routeMap}
              alt=""
              width={409.15}
              height={196}
              className="h-auto w-full"
            />
            <Image
              src={scooterMarker}
              alt=""
              width={52}
              height={52}
              className="absolute top-[25%] left-[24.2%] h-auto w-[12.6%] rounded-full bg-white"
            />
            <span className="absolute top-[74%] left-[53.2%] flex aspect-square w-[8.2%] items-center justify-center rounded-full bg-app-green">
              <Image src={homeIcon} alt="" width={23} height={23} className="h-auto w-[68%]" />
            </span>
          </div>
          <div className="flex h-18 items-center justify-between pr-3 pl-4">
            <p className="text-[26px] leading-[39px] font-bold sm:text-[30px]">6 min away</p>
            <span aria-hidden className="rounded-[7px] bg-app-green p-3.5">
              <Image src={phoneIcon} alt="" width={23} height={23} />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
