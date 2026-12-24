import { Container } from '~/components/Container'
import { Logo } from '~/components/Logo'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line py-10">
      <Container className="flex flex-col justify-between gap-6 text-sm text-quiet sm:flex-row sm:items-center">
        <Logo className="h-7 w-auto self-start sm:self-auto" />
        <p>&copy; {new Date().getFullYear()} TOS Buddy</p>
      </Container>
    </footer>
  )
}
