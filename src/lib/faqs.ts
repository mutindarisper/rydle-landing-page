export type Faq = { question: string; answer: string }

// The answers on location, records and personal data restate the privacy
// policy. Change them together.
export const homeFaqs: Faq[] = [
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
    question: 'What do I need to sign up?',
    answer:
      'Your business name, a work email and a password. You can also sign up with Google.',
  },
]

export const kenyaFaqs: Faq[] = [
  {
    question: 'Can my customers pay with M-Pesa?',
    answer:
      'Yes, straight to you, the way they do now. Rydle does not process payments, so M-Pesa, cash and anything else you accept stay between you and your customer.',
  },
  {
    question: 'Does Rydle work with Kenyan phone numbers?',
    answer: 'Yes. Enter the number with its country code, for example +254 712 345 678.',
  },
  {
    question: 'Do my customers need to install an app?',
    answer: 'No. You send them a tracking link, and it opens in the browser on their phone.',
  },
  {
    question: 'How does Rydle handle personal data?',
    answer:
      'Our privacy policy is written with reference to the Kenya Data Protection Act, 2019. A rider’s location is collected only while they are online, and it stops when they go offline.',
  },
]

export const pricingFaqs: Faq[] = [
  {
    question: 'Can I change my plan later?',
    answer: 'Yes. Move to a bigger plan when you take on more riders, or a smaller one if you have fewer.',
  },
  {
    question: 'Can I cancel my subscription?',
    answer: 'Yes, at any time. Plans are monthly, with no long-term contract.',
  },
  {
    question: 'Do I need to own a fleet of bikes?',
    answer:
      'No. Rydle works with the riders you already have, whether the bikes are yours or theirs. It does not supply riders.',
  },
  {
    question: 'Can customers track their orders?',
    answer:
      'Yes, on every plan. You send them a tracking link, and it opens in the browser on their phone.',
  },
]
