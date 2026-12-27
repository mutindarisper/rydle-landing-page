'use client'

import { useState } from 'react'
import { demoStages } from '../lib/demoStages'
import { BusinessScreen } from './BusinessScreen'
import { CustomerScreen } from './CustomerScreen'
import { DisplayHeading } from './DisplayHeading'
import { RiderScreen } from './RiderScreen'

export function DemoSection() {
  const [stageIndex, setStageIndex] = useState(0)
  const stage = demoStages[stageIndex]

  return (
    <section
      id="demo"
      aria-labelledby="demo-title"
      className="bg-ink px-gutter pt-12 pb-16 text-white lg:pt-[69px] lg:pb-[97px]"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <DisplayHeading
          id="demo-title"
          lines={['One delivery.', 'Three screens.']}
          className="[--display-leading:1.04] [--display-pad:0em]"
        />
        <p className="max-w-83 text-[17px] leading-7 text-mist lg:mr-[min(6.25cqw,89px)] lg:w-83 lg:shrink-0 lg:text-[19px] lg:leading-7.5">
          Tap a stage of this sample order. The business, the rider and the customer all see it
          change together.
        </p>
      </div>

      <div
        role="group"
        aria-label="Stage of the sample order"
        className="mt-10 grid grid-cols-2 gap-2 lg:mt-[53px] lg:grid-cols-4"
      >
        {demoStages.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            aria-pressed={index === stageIndex}
            onClick={() => setStageIndex(index)}
            className="h-[55px] cursor-pointer rounded-lg bg-panel px-4 text-left text-[15px] font-bold transition-colors hover:bg-[#2c4139] focus-visible:outline-white aria-pressed:bg-brand aria-pressed:text-ink sm:text-[17px]"
          >
            {label}
          </button>
        ))}
      </div>

      <p role="status" className="sr-only">
        {`${stage.label}. The customer sees: ${stage.customer.message}`}
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-[51px] xl:grid-cols-[minmax(0,2.69fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <Screen title="The business" className="@container md:col-span-2 xl:col-span-1">
          <BusinessScreen view={stage.business} />
        </Screen>
        <Screen title="The rider">
          <RiderScreen delivery={stage.rider} />
        </Screen>
        <Screen title="The customer">
          <CustomerScreen view={stage.customer} />
        </Screen>
      </div>
    </section>
  )
}

type ScreenProps = { title: string; className?: string; children: React.ReactNode }

function Screen({ title, className = '', children }: ScreenProps) {
  return (
    <article className={`flex min-w-0 flex-col gap-3.5 ${className}`}>
      <h3 className="text-[19px] leading-[23px] font-bold">{title}</h3>
      <div className="flex-1 overflow-hidden rounded-3xl bg-white text-sm leading-[17px] text-app-text">
        {children}
      </div>
    </article>
  )
}
