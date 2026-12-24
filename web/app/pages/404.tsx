import { Button } from '~/components/Button'
import { Container } from '~/components/Container'
import { PageMeta } from '~/components/PageMeta'

export default function NotFound() {
  return (
    <Container className="pt-12 sm:pt-20">
      <PageMeta title="Page not found | TOS Buddy" description="There is nothing at this address." />
      <h1 className="text-4xl tracking-tight sm:text-5xl">Page not found</h1>
      <p className="mt-4 text-lg">There is nothing at this address.</p>
      <Button href="/websites" className="mt-8">
        See all websites
      </Button>
    </Container>
  )
}
