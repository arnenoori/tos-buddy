import { AddWebsiteForm } from './AddWebsiteForm';
import { BackgroundBeams } from './ui/background-beams';

export default function AddAWebsite() {
  return (
    <div className="h-[40rem] w-full rounded-md bg-neutral-950 relative flex flex-col items-center justify-center antialiased">
      <div className="max-w-2xl mx-auto p-4">
        <h1 className="relative z-10 text-lg md:text-7xl bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-600 text-center font-sans font-bold">
          Add a website
        </h1>
        <p className="text-neutral-400 max-w-lg mx-auto my-2 text-sm text-center relative z-10">
          Give us a website and we&apos;ll look for its terms of service and summarize them.
        </p>
        <div className="relative z-10 mt-8 text-white">
          <AddWebsiteForm />
        </div>
      </div>
      <BackgroundBeams />
    </div>
  );
}
