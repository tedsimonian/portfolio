import Link from 'next/link'
import clsx from 'clsx'

// No `dark:` variants anywhere: the semantic tokens resolve per mode already.
const variantStyles = {
  // The brand magenta as a fill is byte-identical in both modes — this is the
  // one element that is literally the same colour on parchment and on obsidian.
  primary: 'bg-brand text-on-brand font-semibold hover:bg-brand-hover',
  secondary:
    'bg-surface text-ink border border-edge font-medium hover:bg-surface-raised',
  ghost: 'text-ink-muted font-medium hover:text-ink',
}

type ButtonProps = {
  variant?: keyof typeof variantStyles
} & (
  | (React.ComponentPropsWithoutRef<'button'> & { href?: undefined })
  | React.ComponentPropsWithoutRef<typeof Link>
)

export function Button({
  variant = 'primary',
  className,
  ...props
}: ButtonProps) {
  className = clsx(
    'text-small ease-quest inline-flex items-center justify-center gap-2 rounded-md px-3 py-2 transition-colors duration-(--duration-quick)',
    variantStyles[variant],
    className,
  )

  return typeof props.href === 'undefined' ? (
    <button className={className} {...props} />
  ) : (
    <Link className={className} {...props} />
  )
}
