import { formatPrice, plans, type Plan } from '../lib/plans'
import { CheckIcon } from './CheckIcon'
import { DisplayHeading } from './DisplayHeading'

const promises = ['Simple, transparent pricing', 'No long-term contracts', 'Cancel anytime']

export function PricingPlans() {
  return (
    <section aria-labelledby="pricing-title" className="relative px-gutter pt-10 lg:pt-15">
      {/* The green stops partway down the cards. */}
      <div aria-hidden className="absolute inset-x-0 top-0 bottom-40 bg-brand lg:bottom-52" />

      <div className="relative">
        <DisplayHeading
          as="h1"
          id="pricing-title"
          lines={['Grows with', 'your riders']}
          className="display-hero"
        />
        <p className="mt-3 max-w-125 text-[17px] leading-7 font-medium lg:mt-4 lg:text-[19px] lg:leading-7.5">
          Manage orders, assign riders and keep customers updated from one place. Pick the plan that
          fits your team.
        </p>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px] leading-6 font-bold">
          {promises.map((promise) => (
            <li key={promise} className="flex items-center gap-2">
              <span aria-hidden>✓</span>
              {promise}
            </li>
          ))}
        </ul>

        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </ul>
        <p className="mt-6 text-center text-[15px] leading-6">
          Prices are per month, in Kenyan shillings.
        </p>
      </div>
    </section>
  )
}

function PlanCard({ plan }: { plan: Plan }) {
  const { name, summary, price, riders, features, action, recommended } = plan

  return (
    <li
      className={`relative flex flex-col rounded-3xl p-6 shadow-[0_8px_30px_#0d14121f] lg:p-8 ${recommended ? 'bg-ink text-white' : 'bg-white'}`}
    >
      {recommended && (
        <p className="absolute top-0 right-7 -translate-y-1/2 rounded-full bg-sun px-4 py-1.5 text-[13px] leading-4.5 font-bold text-ink">
          Recommended
        </p>
      )}
      <h2 className="text-2xl leading-7 font-extrabold">{name}</h2>
      <p className={`mt-2 leading-6 lg:min-h-12 ${recommended ? 'text-mist' : 'text-app-muted'}`}>
        {summary}
      </p>
      <p className="mt-5 whitespace-nowrap">
        <span className="text-[28px] leading-10 min-[360px]:text-[34px] font-extrabold tracking-tight">
          {formatPrice(price)}
        </span>{' '}
        / month
      </p>
      <ul
        className={`mt-6 mb-8 flex flex-col gap-3 border-t pt-6 leading-6 ${recommended ? 'border-white/20' : 'border-rule'}`}
      >
        {name == "Business" ? [`At least ${riders} riders`, ...features].map((feature, index) => (
          <li key={feature} className={`flex gap-3 ${index === 0 ? 'font-bold' : ''}`}>
            <CheckIcon />
            {feature}
          </li>
        ))
        
        :
         [`Up to ${riders} riders`, ...features].map((feature, index) => (
          <li key={feature} className={`flex gap-3 ${index === 0 ? 'font-bold' : ''}`}>
            <CheckIcon />
            {feature}
          </li>
        ))}
      </ul>
      <a
        href={action.href}
        aria-label={`${action.label}: ${name} plan`}
        className={`mt-auto flex h-13 items-center justify-center rounded-full text-[17px] font-bold transition-colors ${recommended ? 'bg-brand text-ink hover:bg-white' : 'border-2 border-ink hover:bg-ink hover:text-white'}`}
      >
        {action.label}
      </a>
    </li>
  )
}
