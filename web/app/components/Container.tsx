import clsx from 'clsx'

export function Container({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      className={clsx('mx-auto w-full max-w-6xl px-5 sm:px-8', className)}
      {...props}
    />
  )
}
