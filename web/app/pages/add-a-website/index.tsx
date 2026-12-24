import { AddWebsiteForm } from '~/components/AddWebsiteForm';
import { Container } from '~/components/Container';

export default function AddAWebsitePage() {
  return (
    <Container className="pt-12 sm:pt-20">
      <div className="max-w-xl">
        <h1 className="text-4xl tracking-tight sm:text-5xl">Add a website</h1>
        <p className="mb-10 mt-4 text-lg">Give us its address and we&apos;ll look for its terms and summarize them.</p>
        <AddWebsiteForm />
      </div>
    </Container>
  );
}
