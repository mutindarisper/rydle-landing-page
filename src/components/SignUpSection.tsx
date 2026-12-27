import Image from 'next/image'
import doorstep from '../assets/illustration-delivery-at-door.svg'
import { DisplayHeading } from './DisplayHeading'
import { SignUpLink } from './SignUpLink'

export function SignUpSection() {
  return (
    <section
      aria-labelledby="signup-title"
      className="relative bg-brand px-gutter pt-16 lg:h-[433px] lg:pt-[119px]"
    >
      <DisplayHeading id="signup-title" lines={['Get the next', 'one to the door.']} />
      <SignUpLink className="mt-6" />

      {/* The artwork is a little wider than its frame, which crops both sides.
          Its doorstep runs 6px into the footer. */}
      <div className="relative z-10 mt-10 -mb-1.5 ml-auto flex w-full max-w-[497px] justify-center overflow-hidden lg:absolute lg:right-gutter lg:bottom-0 lg:mt-0 lg:w-[42cqw]">
        <Image
          src={doorstep}
          alt="A rider delivering a parcel at the door"
          width={520.674}
          height={386}
          className="h-auto w-[104.8%] max-w-none shrink-0"
        />
      </div>
    </section>
  )
}
