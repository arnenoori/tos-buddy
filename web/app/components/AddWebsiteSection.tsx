import Image from 'next/image';
import { AddWebsiteForm } from '~/components/AddWebsiteForm';
import { Container } from '~/components/Container';
import backgroundImage from '~/images/background-newsletter.jpg';

export function AddWebsiteSection() {
  return (
    <section>
      <Container>
        <div className="relative -mx-5 overflow-hidden bg-surface px-5 py-16 sm:mx-0 sm:rounded-5xl sm:px-12 sm:py-20 lg:px-16">
          <Image
            className="absolute left-1/2 top-0 max-w-none translate-x-[-10%] translate-y-[-45%] lg:translate-x-[-32%]"
            src={backgroundImage}
            alt=""
            width={919}
            height={1351}
          />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="text-3xl tracking-tight sm:text-4xl">Missing a website?</h2>
              <p className="mt-3 text-lg text-ink">Give us its address and we&apos;ll look for its terms.</p>
            </div>
            <div className="self-start rounded-3xl bg-white p-6">
              <AddWebsiteForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
