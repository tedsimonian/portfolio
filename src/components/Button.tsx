import Link from 'next/link'
import clsx from 'clsx'

const variantStyles = {
  primary:
    'bg-neutral-900 font-semibold text-neutral-50 hover:bg-neutral-700 active:bg-neutral-900 active:text-neutral-50/70 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-300 dark:active:bg-neutral-100 dark:active:text-neutral-900/70',
  secondary:
    'bg-neutral-100 font-medium text-neutral-900 hover:bg-neutral-200 active:bg-neutral-200 active:text-neutral-900/60 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700 dark:hover:text-neutral-50 dark:active:bg-neutral-800 dark:active:text-neutral-50/70',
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
    'inline-flex items-center gap-2 justify-center rounded-md py-2 px-3 text-sm outline-offset-2 transition active:transition-none',
    variantStyles[variant],
    className,
  )

  return typeof props.href === 'undefined' ? (
    <button className={className} {...props} />
  ) : (
    <Link className={className} {...props} />
  )
}
