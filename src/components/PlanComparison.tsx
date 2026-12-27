import { formatPrice, planComparison, plans } from '../lib/plans'
import { CheckIcon } from './CheckIcon'
import { DisplayHeading } from './DisplayHeading'

const highlight = (index: number) => (plans[index].recommended ? 'bg-mint' : '')

export function PlanComparison() {
  return (
    <section aria-labelledby="compare-title" className="px-gutter pt-20 lg:pt-28">
      <DisplayHeading id="compare-title" lines={['Compare', 'the plans']} />

      <table className="mt-8 w-full table-fixed border-collapse text-[15px] leading-5 sm:text-[17px] sm:leading-6">
        <thead>
          <tr className="border-b-2 border-ink">
            <th scope="col" className="w-[34%] py-4 sm:w-[40%] text-left font-bold">
              Feature
            </th>
            {plans.map(({ name, price }, index) => (
              <th
                key={name}
                scope="col"
                className={`rounded-t-2xl py-4 text-[13px] font-bold sm:text-[17px] ${highlight(index)}`}
              >
                {name}
                <span className="hidden text-[15px] font-normal lg:block">
                  {formatPrice(price)} / month
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-rule">
            <th scope="row" className="py-4 pr-3 text-left font-normal">
              Riders
            </th>
            {plans.map(({ name, riders }, index) => (
              <td key={name} className={`py-4 text-center font-bold ${highlight(index)}`}>
                <span className="max-sm:sr-only">Up to </span>
                {riders}
              </td>
            ))}
          </tr>
          {planComparison.map(({ feature, included }) => (
            <tr key={feature} className="border-b border-rule">
              <th scope="row" className="py-4 pr-3 text-left font-normal">
                {feature}
              </th>
              {included.map((isIncluded, index) => (
                <td key={plans[index].name} className={`py-4 text-center ${highlight(index)}`}>
                  {isIncluded ? <CheckIcon className="mx-auto" /> : <span aria-hidden>–</span>}
                  <span className="sr-only">{isIncluded ? 'Included' : 'Not included'}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
