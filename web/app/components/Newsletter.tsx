import Image from 'next/image';
import { AddWebsiteForm } from '~/components/AddWebsiteForm';
import { Container } from '~/components/Container';
import backgroundImage from '~/images/background-newsletter.jpg';

export function Newsletter() {
  return (
    <section id="newsletter" aria-label="Newsletter">
      <Container>
        <div className="relative px-4 py-20 -mx-4 overflow-hidden bg-indigo-50 sm:-mx-6 sm:px-6 md:mx-0 md:rounded-5xl md:px-16 xl:px-24 xl:py-36">
          <Image
            className="absolute left-1/2 top-0 translate-x-[-10%] translate-y-[-45%] lg:translate-x-[-32%]"
            src={backgroundImage}
            alt=""
            width={919}
            height={1351}
          />
          <div className="relative grid max-w-2xl grid-cols-1 mx-auto gap-x-32 gap-y-14 xl:max-w-none xl:grid-cols-2">
            <div>
              <p className="text-4xl font-medium tracking-tighter font-display text-blue-1100 sm:text-5xl">
                Add a website
              </p>
              <p className="mt-4 text-lg tracking-tight text-blue-900">
                Missing one? Give us its address and we&apos;ll look for its terms of service.
              </p>
            </div>
            <div className="text-blue-900">
              <AddWebsiteForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}