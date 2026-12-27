type Tone = 'pending' | 'active' | 'done'

/** Where the rider's marker sits, as a percentage of the map artwork. */
export type MarkerPosition = { x: number; y: number }

export type DemoStage = {
  label: string
  business: {
    status: string
    tone: Tone
    /** How many of the `progressSteps` are behind this order. */
    progress: number
    eta: string
    marker?: MarkerPosition
  }
  /** Null until the delivery has been given to a rider. */
  rider: { status: string; tone: Tone; metric: string; value: string; action?: string } | null
  customer: {
    status: string
    tone: Tone
    message: string
    /** Times of the `timelineSteps` reached so far. */
    times: string[]
    marker?: MarkerPosition
  }
}

export const sampleOrder = {
  id: 'DSP-7A31C04E',
  customer: 'Amina W.',
  rider: 'Brian O.',
}

export const progressSteps = ['Accepted', 'Picked up', 'In transit', 'Delivered']

export const timelineSteps = [
  'Order Created',
  'Rider Assigned',
  'Picked Up',
  'Out for Delivery',
  'Delivered',
]

/** One sample order, as each side sees it. Status wording matches the app's. */
export const demoStages: DemoStage[] = [
  {
    label: 'Order created',
    business: { status: 'Pending', tone: 'pending', progress: 0, eta: 'ETA: 14 min' },
    rider: null,
    customer: {
      status: 'Order Created',
      tone: 'pending',
      message: 'Your order has been created.',
      times: ['10:02 AM'],
    },
  },
  {
    label: 'Rider assigned',
    business: {
      status: 'Accepted',
      tone: 'active',
      progress: 1,
      eta: 'ETA: 14 min',
      marker: { x: 29, y: 46 },
    },
    rider: {
      status: 'Accepted',
      tone: 'active',
      metric: 'ETA',
      value: '14 min',
      action: 'Start',
    },
    customer: {
      status: 'Rider Assigned',
      tone: 'active',
      message: 'Brian is on the way to collect your order.',
      times: ['10:02 AM', '10:04 AM'],
      marker: { x: 20, y: 54 },
    },
  },
  {
    label: 'In transit',
    business: {
      status: 'In transit',
      tone: 'active',
      progress: 3,
      eta: 'ETA: 6 min',
      marker: { x: 71, y: 51 },
    },
    rider: {
      status: 'In transit',
      tone: 'active',
      metric: 'ETA',
      value: '6 min',
      action: 'Navigate',
    },
    customer: {
      status: 'Out for Delivery',
      tone: 'active',
      message: 'Brian has collected your order.',
      times: ['10:02 AM', '10:04 AM', '10:09 AM', '10:10 AM'],
      marker: { x: 63, y: 54 },
    },
  },
  {
    label: 'Delivered',
    business: {
      status: 'Delivered',
      tone: 'done',
      progress: 4,
      eta: 'Delivered at 10:16 AM',
      marker: { x: 55, y: 83 },
    },
    rider: { status: 'Delivered', tone: 'done', metric: 'Delivered', value: '10:16 AM' },
    customer: {
      status: 'Delivered',
      tone: 'done',
      message: 'Your order has been delivered.',
      times: ['10:02 AM', '10:04 AM', '10:09 AM', '10:10 AM', '10:16 AM'],
      marker: { x: 48, y: 89 },
    },
  },
]
