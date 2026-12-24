import Link from 'next/link';
import { useId, useState } from 'react';
import { Button } from '~/components/Button';

type Status =
  | { kind: 'idle' }
  | { kind: 'sending' }
  | { kind: 'error'; message: string }
  | { kind: 'done'; message: string; path?: string };

const FALLBACK_ERROR = 'Something went wrong on our side. Please try again later.';

function isWebAddress(value: string) {
  try {
    return new URL(value.includes('://') ? value : `https://${value}`).hostname.includes('.');
  } catch {
    return false;
  }
}

/** Asks the server to read a website's terms, and says plainly what came of it. */
export function AddWebsiteForm() {
  const id = useId();
  const [address, setAddress] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const isSending = status.kind === 'sending';

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isSending) {
      return;
    }

    const url = address.trim();
    if (!isWebAddress(url)) {
      setStatus({ kind: 'error', message: 'Enter a web address, like example.com.' });
      return;
    }

    setStatus({ kind: 'sending' });
    try {
      const response = await fetch('/api/findTos', {
        body: JSON.stringify({ url }),
        headers: { 'Content-Type': 'application/json' },
        method: 'POST',
      });
      const { message, path } = await response.json();
      setStatus(response.ok ? { kind: 'done', message, path } : { kind: 'error', message: message || FALLBACK_ERROR });
    } catch {
      setStatus({ kind: 'error', message: FALLBACK_ERROR });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor={id} className="text-base font-semibold">
        Website address
      </label>
      <div className="mt-3 flex rounded-3xl bg-white py-2.5 pr-2.5 focus-within:ring-2 focus-within:ring-blue-900">
        <input
          id={id}
          type="text"
          inputMode="url"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          placeholder="example.com"
          aria-describedby={`${id}-status`}
          aria-invalid={status.kind === 'error'}
          className="-my-2.5 min-w-0 flex-auto border-0 bg-transparent pl-6 pr-2.5 text-base text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-0"
          value={address}
          onChange={(event) => {
            setAddress(event.target.value);
            if (!isSending) {
              setStatus({ kind: 'idle' });
            }
          }}
        />
        <Button type="submit" disabled={isSending}>
          Add
        </Button>
      </div>
      <p id={`${id}-status`} role="status" className="mt-3 min-h-[3rem] text-base">
        {status.kind === 'sending' && 'Looking for their terms. This can take up to a minute.'}
        {status.kind === 'error' && status.message}
        {status.kind === 'done' && (
          <>
            {status.message}{' '}
            {status.path && (
              <Link href={status.path} className="font-semibold underline">
                Read the summary
              </Link>
            )}
          </>
        )}
      </p>
    </form>
  );
}
