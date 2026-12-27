import { DisplayHeading } from './DisplayHeading'

const points = [
  {
    title: 'Your own boda boda riders',
    text: 'Invite the riders who already work with you. Each one sees the deliveries you assign, and you see who is online and nearby.',
  },
  {
    title: 'Fewer “uko wapi?” calls',
    text: 'Send your customer a tracking link. They see the rider on the map and how many minutes are left, without calling you or the rider.',
  },
  {
    title: 'M-Pesa or cash, as you do now',
    text: 'Customers keep paying you directly. Rydle looks after the delivery and never handles the money.',
  },
  {
    title: 'Directions a map can’t give',
    text: 'Search for the address, then add a note for the rider: the gate colour, the floor, or the shop it’s opposite.',
  },
]

export function KenyaSection() {
  return (
    <section
      aria-labelledby="kenya-title"
      className="flex flex-col gap-10 bg-sun px-gutter py-16 lg:flex-row lg:justify-between lg:py-24"
    >
      <DisplayHeading
        id="kenya-title"
        lines={['Fits how you', 'deliver now.']}
        className="shrink-0 self-start"
      />
      <ul className="grid w-full gap-x-8 gap-y-8 border-t-2 border-ink pt-8 sm:grid-cols-2 lg:w-[56.2%]">
        {points.map(({ title, text }) => (
          <li key={title}>
            <h3 className="text-[19px] leading-[25px] font-bold">{title}</h3>
            <p className="mt-2 text-[17px] leading-7">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
