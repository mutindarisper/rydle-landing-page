import Image from 'next/image'
import logo from '../assets/logo-rydle.svg'
import { sampleOrder, type DemoStage } from '../lib/demoStages'
import { StatusPill } from './StatusPill'

/** A picture of the rider's app. Nothing in it is a real control. */
export function RiderScreen({ delivery }: { delivery: DemoStage['rider'] }) {
  return (
    <div className="flex flex-col gap-4 p-4 md:min-h-[601px]">
      <div className="flex items-center gap-[7px] border-b border-app-line pb-3">
        <Image src={logo} alt="" width={84} height={22} />
        <span className="rounded-[3px] bg-[#28313d] p-[3px] text-[11.7px] leading-3.5 text-white">
          RIDER
        </span>
        <span className="ml-auto flex items-center gap-1">
          <span aria-hidden className="size-2 rounded-full bg-app-green" />
          Online
        </span>
      </div>

      <h4 className="text-xl leading-6 font-bold">Your Deliveries</h4>

      {delivery ? (
        <div className="flex flex-col gap-3 rounded-lg border border-app-line p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold">{sampleOrder.id}</p>
            <StatusPill tone={delivery.tone}>{delivery.status}</StatusPill>
          </div>
          <p className="text-app-muted">
            Customer: <span className="font-bold text-app-text">{sampleOrder.customer}</span>
          </p>
          <p className="border-t border-app-line pt-3 text-app-muted">
            {delivery.metric}: <span className="font-bold text-app-text">{delivery.value}</span>
          </p>
          {delivery.action && (
            <span
              aria-hidden
              className="rounded-[7px] bg-app-green p-3 text-center font-bold text-white"
            >
              {delivery.action}
            </span>
          )}
        </div>
      ) : (
        <p className="rounded-lg border border-app-line p-4 leading-[21px] text-app-muted">
          Nothing assigned yet. New deliveries appear here.
        </p>
      )}
    </div>
  )
}
