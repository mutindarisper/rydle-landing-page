'use client'

import Image from 'next/image'
import { useState } from 'react'
import scooterMarker from '../assets/delivery-scooter-marker.svg'
import riderMap from '../assets/map-rider-illustration.svg'
import { DisplayHeading } from './DisplayHeading'

/** The switch works: going offline takes the rider off the map. */
export function RiderPanel() {
  const [isOnline, setIsOnline] = useState(true)

  return (
    <section
      id="riders"
      aria-labelledby="riders-title"
      className="bg-sun py-16 pr-gutter pl-gutter lg:pt-[95px] lg:pr-12 lg:pb-[119px]"
    >
      <DisplayHeading id="riders-title" lines={['Off shift.', 'Off the map.']} />
      <p className="mt-4 max-w-[500px] text-[17px] text-pretty leading-7 lg:text-[19px] lg:leading-7.5">
        Riders decide when they’re online. While they are, you can see who’s nearby and ready to go.
        When they switch off, so does location sharing.
      </p>

      <div className="relative mt-10 max-w-[652px]">
        <div className="relative mx-auto w-[91%] overflow-hidden rounded-3xl">
          <Image
            src={riderMap}
            alt=""
            width={591.5}
            height={396.653}
            className="h-auto w-full"
          />
          <Image
            src={scooterMarker}
            alt=""
            width={110}
            height={111}
            className={`absolute top-[25.7%] left-[41.2%] h-auto w-[18.6%] transition duration-300 motion-reduce:transition-none ${isOnline ? '' : 'scale-50 opacity-0'}`}
          />
        </div>

        <div className="absolute inset-x-0 bottom-0 flex h-16 items-center rounded-3xl bg-white px-4 shadow-[0_4px_19px_#00000021] sm:inset-x-4 sm:bottom-4 sm:h-18">
          <span
            aria-hidden
            className={`mr-[11px] size-3 rounded-full transition-colors ${isOnline ? 'bg-app-green' : 'bg-app-muted'}`}
          />
          <span aria-hidden className="text-xl font-extrabold sm:text-[23px]">
            {isOnline ? 'Online' : 'Offline'}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={isOnline}
            aria-label="Online"
            onClick={() => setIsOnline(!isOnline)}
            className={`ml-auto h-12 w-21 cursor-pointer rounded-[28px] p-1 transition-colors ${isOnline ? 'bg-app-green' : 'bg-app-muted'}`}
          >
            <span
              className={`block size-10 rounded-full bg-white transition-transform motion-reduce:transition-none ${isOnline ? 'translate-x-9' : ''}`}
            />
          </button>
        </div>
      </div>
    </section>
  )
}
