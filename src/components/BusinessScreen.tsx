import Image from 'next/image'
import map from '../assets/dashboard-delivery-map.svg'
import logo from '../assets/logo-rydle.svg'
import { progressSteps, sampleOrder, type DemoStage } from '../lib/demoStages'
import { DeliveryMap } from './DeliveryMap'
import { StatusPill } from './StatusPill'

const navItems = [
  { icon: '▦', label: 'Dashboard' },
  { icon: '♧', label: 'Riders' },
  { icon: '⬡', label: 'Orders' },
  { icon: '▱', label: 'Deliveries', active: true },
]

/** A picture of the app's tracking page. Nothing in it is a real control. */
export function BusinessScreen({ view }: { view: DemoStage['business'] }) {
  const isAssigned = view.progress > 0

  return (
    <div className="flex min-h-[601px]">
      <div
        aria-hidden
        className="hidden w-[155px] shrink-0 border-r border-app-line px-3 pt-4 @min-[690px]:block"
      >
        <Image src={logo} alt="" width={100} height={26} className="ml-1" />
        <ul className="mt-[22px] font-semibold">
          {navItems.map(({ icon, label, active }) => (
            <li
              key={label}
              className={`flex h-[39px] items-center gap-2 px-2 ${active ? 'rounded-[7px] bg-app-green text-white' : ''}`}
            >
              <span>{icon}</span>
              {label}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-[11px] p-4">
        <div className="flex h-11 items-start justify-between border-b border-app-line">
          <h4 className="text-xl leading-6 font-extrabold">Track Delivery</h4>
          <span
            aria-hidden
            className="rounded-lg border border-app-line px-2.5 py-1.5 text-[11px] leading-[13px] font-extrabold"
          >
            ↔&nbsp; Copy link
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-3 @min-[534px]:flex-row">
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className="rounded-lg border border-[#182232] p-4 pb-5">
              <h5 className="mb-2.5 text-base leading-[19px] font-bold">Active Tracking</h5>
              <StatusPill tone={view.tone}>{view.status}</StatusPill>
              <dl className="mt-[15px] flex flex-col gap-[15px]">
                <Detail label="Order ID" value={sampleOrder.id} />
                <Detail label="Rider" value={isAssigned ? sampleOrder.rider : 'Not assigned'} />
                <Detail label="Customer" value={sampleOrder.customer} />
              </dl>
            </div>

            <div className="rounded-lg border border-app-line p-4">
              <h5 className="mb-2.5 text-base leading-[19px] font-bold">Delivery Progress</h5>
              <ol className="flex flex-col items-start gap-2.5">
                {progressSteps.map((step, index) => (
                  <li key={step} className="flex">
                    <StatusPill tone={index < view.progress ? 'done' : 'idle'}>{step}</StatusPill>
                  </li>
                ))}
              </ol>
              <p className="mt-[15px] font-bold">{view.eta}</p>
            </div>

            {!isAssigned && (
              <span
                aria-hidden
                className="rounded-[7px] bg-app-green p-3.5 text-center font-bold text-white"
              >
                Assign Rider
              </span>
            )}
          </div>

          <DeliveryMap
            src={map}
            width={290.48}
            height={512.135}
            marker={view.marker}
            className="w-full shrink-0 self-start rounded-lg @min-[534px]:w-[290px]"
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
