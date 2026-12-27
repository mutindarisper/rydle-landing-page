import Image from 'next/image'
import shortMap from '../assets/customer-delivery-map.svg'
import map from '../assets/dashboard-delivery-map.svg'
import logo from '../assets/logo-rydle.svg'
import {
  progressSteps,
  sampleOrder,
  type DemoStage,
  type MarkerPosition,
} from '../lib/demoStages'
import { DeliveryMap } from './DeliveryMap'
import { StatusPill } from './StatusPill'

const navItems = [
  { icon: '▦', label: 'Dashboard' },
  { icon: '♧', label: 'Riders' },
  { icon: '⬡', label: 'Orders' },
  { icon: '▱', label: 'Deliveries', active: true },
]

type BusinessScreenProps = {
  view: DemoStage['business']
  /** The rider's place on the customer's map, which narrow screens use. */
  shortMapMarker?: MarkerPosition
}

/** A picture of the app's tracking page. Nothing in it is a real control. */
export function BusinessScreen({ view, shortMapMarker }: BusinessScreenProps) {
  const isAssigned = view.progress > 0

  return (
    <div className="flex @min-[534px]:min-h-150.25">
      <div
        aria-hidden
        className="hidden w-38.75 shrink-0 border-r border-app-line px-3 pt-4 @min-[690px]:block"
      >
        <Image src={logo} alt="" width={100} height={26} className="ml-1" />
        <ul className="mt-5.5 font-semibold">
          {navItems.map(({ icon, label, active }) => (
            <li
              key={label}
              className={`flex h-9.75 items-center gap-2 px-2 ${active ? 'rounded-[7px] bg-app-green text-white' : ''}`}
            >
              <span>{icon}</span>
              {label}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2.75 p-4">
        <div className="flex h-11 items-start justify-between border-b border-app-line">
          <h4 className="text-xl leading-6 font-extrabold">Track Delivery</h4>
          <span
            aria-hidden
            className="rounded-full border border-app-line px-2.5 py-1.5 text-[11px] leading-3.25 font-extrabold"
          >
            ↔&nbsp; Copy link
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-3 @min-[534px]:flex-row">
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className="rounded-lg border border-[#182232] p-4 @min-[534px]:pb-5">
              <h5 className="mb-2.5 text-base leading-4.75 font-bold">Active Tracking</h5>
              <StatusPill tone={view.tone}>{view.status}</StatusPill>
              <dl className="mt-3 flex flex-col gap-2 @min-[534px]:mt-3.75 @min-[534px]:gap-3.75">
                <Detail label="Order ID" value={sampleOrder.id} />
                <Detail label="Rider" value={isAssigned ? sampleOrder.rider : 'Not assigned'} />
                <Detail label="Customer" value={sampleOrder.customer} />
              </dl>
            </div>

            <div className="rounded-lg border border-app-line p-4">
              <h5 className="mb-2.5 text-base leading-4.75 font-bold">Delivery Progress</h5>
              <ol className="flex flex-wrap items-start gap-1.5 @min-[534px]:flex-col @min-[534px]:gap-2.5">
                {progressSteps.map((step, index) => (
                  <li key={step} className="flex">
                    <StatusPill tone={index < view.progress ? 'done' : 'idle'}>{step}</StatusPill>
                  </li>
                ))}
              </ol>
              <p className="mt-3 font-bold @min-[534px]:mt-3.75">{view.eta}</p>
            </div>

            {!isAssigned && (
              <span
                aria-hidden
                className="rounded-full bg-app-green p-3.5 text-center font-bold text-white"
              >
                Assign Rider
              </span>
            )}
          </div>

          {/* The tall map would double the height of a phone's screen. */}
          <DeliveryMap
            src={shortMap}
            width={262.47}
            height={204.587}
            marker={shortMapMarker}
            className="rounded-lg @min-[534px]:hidden"
          />
          <DeliveryMap
            src={map}
            width={290.48}
            height={512.135}
            marker={view.marker}
            className="hidden w-72.5 shrink-0 self-start rounded-lg @min-[534px]:block"
          />
        </div>
      </div>
    </div>
  )
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-2">
      <dt>{label}</dt>
      <dd className="font-bold whitespace-nowrap">{value}</dd>
    </div>
  )
}
