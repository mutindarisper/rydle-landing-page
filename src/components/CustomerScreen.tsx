import Image from 'next/image'
import map from '../assets/customer-delivery-map.svg'
import phoneIcon from '../assets/icon-phone.svg'
import logo from '../assets/logo-rydle.svg'
import { sampleOrder, timelineSteps, type DemoStage } from '../lib/demoStages'
import { DeliveryMap } from './DeliveryMap'
import { StatusPill } from './StatusPill'

/** A picture of the customer's tracking page. Nothing in it is a real control. */
export function CustomerScreen({ view }: { view: DemoStage['customer'] }) {
  const isAssigned = view.times.length > 1

  return (
    <div className="flex flex-col pt-4 pb-4 md:min-h-[601px]">
      <div className="flex items-center justify-between gap-1 px-4">
        <Image src={logo} alt="" width={84} height={22} />
        <StatusPill tone={view.tone}>{view.status}</StatusPill>
      </div>
      <h4 className="mt-3.5 min-h-[74px] px-4 font-bold">{view.message}</h4>

      <DeliveryMap src={map} width={262.47} height={204.587} marker={view.marker} />

      <ol className="px-4 py-3 leading-[29px]">
        {timelineSteps.map((step, index) => {
          const time = view.times[index]
          const isCurrent = index === view.times.length - 1
          return (
            <li key={step} className="flex justify-between gap-2 font-semibold text-app-muted">
              <span className={isCurrent ? 'font-black text-app-text' : ''}>
                <span
                  aria-hidden
                  className={`mr-2.5 ml-px inline-block size-2.5 rounded-full ${time ? 'bg-app-green' : 'border-[1.5px] border-current'}`}
                />
                {step}
              </span>
              {time && <span className="text-xs leading-[29px] whitespace-nowrap">{time}</span>}
            </li>
          )
        })}
      </ol>

      <div className="mx-4 mt-auto flex items-start justify-between border-t border-app-line pt-3.5">
        <p className="leading-[23px]">
          <span className="block text-[11.7px]">Your rider</span>
          <span className="font-bold">{isAssigned ? sampleOrder.rider : 'Not assigned'}</span>
        </p>
        <span
          aria-hidden
          className={`rounded-[7px] bg-app-green p-[9px] transition-opacity ${isAssigned ? '' : 'opacity-27'}`}
        >
          <Image src={phoneIcon} alt="" width={23} height={23} />
        </span>
      </div>
    </div>
  )
}
