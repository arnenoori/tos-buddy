import { useRouter } from 'next/router'
import { Footer } from '~/components/Footer'
import { Header } from '~/components/Header'

export function Layout({ children }: { children: React.ReactNode }) {
  const { asPath } = useRouter()

  return (
    <div className="flex min-h-dvh flex-col">
      {/* A new page starts with a fresh header, so an open search closes. */}
      <Header key={asPath} />
      <main className="flex-auto">{children}</main>
      <Footer />
    </div>
  )
}
