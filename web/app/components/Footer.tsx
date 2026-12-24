import Link from 'next/link'
import { Container } from '~/components/Container'
import { Logo } from '~/components/Logo'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line py-10">
      <Container className="flex flex-col justify-between gap-4 text-sm text-quiet sm:flex-row sm:items-center">
        <Logo className="h-7 w-auto self-start sm:self-auto" />
        <nav aria-label="Footer" className="flex gap-6">
          <Link href="/add-a-website" className="inline-flex min-h-11 items-center hover:text-teal-deep">
            Add a website
          </Link>
          <a href="https://github.com/arnenoori/tos-buddy" className="inline-flex min-h-11 items-center hover:text-teal-deep">
            GitHub
          </a>
        </nav>
        <p>&copy; {new Date().getFullYear()} TOS Buddy</p>
      </Container>
    </footer>
  )
}
