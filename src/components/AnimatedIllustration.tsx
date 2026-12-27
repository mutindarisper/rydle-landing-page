import Image, { type ImageProps, type StaticImageData } from 'next/image'

type AnimatedIllustrationProps = ImageProps & { src: StaticImageData }

/**
 * An SVG with its own animation inside. Browsers don't reliably pass the
 * reduced-motion setting into an image, so the page picks the file's #still
 * version instead.
 */
export function AnimatedIllustration({ src, alt, ...props }: AnimatedIllustrationProps) {
  return (
    <picture className="contents">
      <source media="(prefers-reduced-motion: reduce)" srcSet={`${src.src}#still`} />
      <Image src={src} alt={alt} {...props} />
    </picture>
  )
}
