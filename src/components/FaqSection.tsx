import type { Faq } from '../lib/faqs'
import { DisplayHeading } from './DisplayHeading'

/** Keeps "M-Pesa" from breaking at its hyphen. */
function unbroken(text: string) {
  return text.split(/(M-Pesa)/).map((part, index) =>
    part === 'M-Pesa' ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  )
}

export function FaqSection({ questions }: { questions: Faq[] }) {
  return (
    <section
      id="faqs"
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
              <span>{unbroken(question)}</span>
              <span aria-hidden className="group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="max-w-[685px] pb-[25px] text-[17px] leading-7">{unbroken(answer)}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
