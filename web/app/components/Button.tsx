import Link from 'next/link'
import clsx from 'clsx'

type ButtonOrLinkProps = {
  className?: string
  children?: React.ReactNode
}

type ButtonAsButton = ButtonOrLinkProps & {
  href?: undefined
  type?: 'button' | 'submit' | 'reset'
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'>

type ButtonAsLink = ButtonOrLinkProps & {
  href: string
} & Omit<React.ComponentProps<typeof Link>, 'href'>

type ButtonProps = ButtonAsButton | ButtonAsLink

export function Button({ className, ...props }: ButtonProps) {
  className = clsx(
    'inline-flex h-11 shrink-0 items-center justify-center rounded-xl bg-ink px-5 text-base font-semibold text-white transition duration-150 hover:bg-ink-hover focus-visible:rounded-xl active:scale-[.97] disabled:opacity-60 motion-reduce:transition-none motion-reduce:active:scale-100',
    className,
  )

  if ('href' in props) {
    return <Link className={className} {...(props as ButtonAsLink)} />
  }

  return <button type="button" className={className} {...(props as ButtonAsButton)} />
}