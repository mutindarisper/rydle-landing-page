type DisplayHeadingProps = {
  as?: 'h1' | 'h2'
  id?: string
  /** Neither line wraps, so keep them short enough for a phone. */
  lines: [string, string]
  className?: string
}

export function DisplayHeading({ as: Tag = 'h2', id, lines, className = '' }: DisplayHeadingProps) {
  return (
    <Tag id={id} className={`display ${className}`}>
      {lines[0]} <br />
      {lines[1]}
    </Tag>
  )
}
