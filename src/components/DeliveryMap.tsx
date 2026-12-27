import Image, { type StaticImageData } from 'next/image'
import scooterMarker from '../assets/delivery-scooter-marker.svg'
import type { MarkerPosition } from '../lib/demoStages'

type DeliveryMapProps = {
  src: StaticImageData
  width: number
  height: number
  marker?: MarkerPosition
  className?: string
}

/** Map artwork with the rider drawn on top, gliding between stages. */
export function DeliveryMap({ src, width, height, marker, className = '' }: DeliveryMapProps) {
  return (
    <div aria-hidden className={`relative overflow-hidden ${className}`}>
      <Image src={src} alt="" width={width} height={height} className="h-auto w-full" />
      {marker && (
        <Image
          src={scooterMarker}
          alt=""
          width={36}
          height={36}
          className="absolute -translate-1/2 rounded-full bg-white transition-[left,top] duration-700 motion-reduce:transition-none"
          style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
        />
      )}
    </div>
  )
}
