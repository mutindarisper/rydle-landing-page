import { DisplayHeading } from './DisplayHeading'

// The answers on location and records restate the privacy policy. Change them
// together.
const questions = [
  {
    question: 'Does Rydle handle customer payments?',
    answer:
      'Not today. Your customers pay you the way they already do, and Rydle looks after the delivery.',
  },
  {
    question: 'When can a business see a rider’s location?',
    answer:
      'While the rider is online in the app, including between deliveries. Rydle stops collecting their location when they go offline.',
  },
  {
    question: 'How long are delivery records kept?',
    answer:
      'Up to 24 months after the delivery is completed, unless they are needed for longer for legal, accounting, security or dispute reasons.',
  },
  {
    question: 'What do I need to sign up?',
    answer:
      'Your business name, a work email and a password. You can also sign up with Google.',
  },
]

export function FaqSection() {
  return (
    <section
      aria-labelledby="faq-title"
      className="flex flex-col gap-10 px-gutter py-16 lg:min-h-[589px] lg:flex-row lg:justify-between lg:pt-24"
    >
      <DisplayHeading id="faq-title" lines={['Good to', 'know first.']} className="shrink-0 self-start" />

      <div className="w-full border-t-2 border-ink lg:w-[56.2%]">
        {questions.map(({ question, answer }, index) => (
          <details
            key={question}
            name="faq"
            open={index === 0}
            className="group border-b border-rule"
          >
            <summary className="flex cursor-pointer list-none justify-between gap-6 py-[27px] text-[17px] leading-[23px] font-bold lg:text-[19px] [&::-webkit-details-marker]:hidden">
              {question}
              <span aria-hidden className="group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="max-w-[685px] pb-[25px] text-[17px] leading-7">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
