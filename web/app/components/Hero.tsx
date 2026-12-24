import { BackgroundImage } from '~/components/BackgroundImage';
import { Button } from '~/components/Button';
import { Container } from '~/components/Container';

export function Hero({ count }: { count: number }) {
  return (
    <div className="relative pb-28 pt-16 sm:pb-36 sm:pt-28">
      <BackgroundImage className="-top-24 bottom-0" />
      <Container className="relative">
        <h1 className="max-w-3xl text-[min(3rem,13vw)] leading-[1.05] tracking-tight sm:text-[min(4.5rem,13vw)]">
          Terms of service, made easy to understand
        </h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink">
          TOS Buddy turns long terms and privacy policies into a short summary, so you know what you agree to.
        </p>
        <Button href="#" className="mt-10 w-full sm:hidden">
          Get Started
        </Button>
        <p className="mt-10 text-ink">{count} websites summarized so far</p>
      </Container>
    </div>
  );
}
