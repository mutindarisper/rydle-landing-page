type DisplayHeadingProps = {
  as?: 'h1' | 'h2'
  id?: string
  /** Always two: the `display` utility is sized for exactly that. */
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
