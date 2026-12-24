import type { Site } from './types'

export const wikipedia: Site = {
  slug: 'wikipedia',
  name: 'Wikipedia',
  url: 'https://www.wikipedia.org',
  category: 'Education',
  description: 'A free reference site written and edited by its users and hosted by the nonprofit Wikimedia Foundation.',
  terms: { url: 'https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use', dated: '2023-06-07' },
  privacy: { url: 'https://foundation.wikimedia.org/wiki/Policy:Privacy_policy', dated: '2025-10-06' },
  readOn: '2026-12-24',
  verdict:
    'You can read Wikipedia for free without an account, and the nonprofit that runs it says it does not sell or rent your personal information. If you edit, your changes become a permanent public record that others may reuse under a free license.',
  risks: [
    {
      text: 'Everything you add, change or remove becomes a permanent public record, shown with your username or, if you are not signed in, a temporary account name.',
      sources: [{ document: 'privacy', section: 'Your Public Contributions' }],
    },
    {
      text: 'An account cannot be removed entirely once you create it, because your public contributions must stay linked to you, though you can usually hide what is on your user page.',
      sources: [{ document: 'privacy', section: 'Account Information & Registration' }],
    },
    {
      text: 'Articles are written by users, the Wikimedia Foundation does not guarantee they are accurate, and they should not be taken as professional advice on medical, legal or financial issues.',
      sources: [
        { document: 'terms', section: '1. Our Services' },
        { document: 'terms', section: '3. Content We Host' },
      ],
    },
    {
      text: 'Text you write is generally licensed for anyone to reuse, even commercially, under the license terms, and you agree not to take that permission back except as the license allows.',
      sources: [{ document: 'terms', section: '7. Licensing of Content' }],
    },
    {
      text: 'You are legally responsible for your own edits, and the Wikimedia Foundation warns that authorities outside the US may try to apply their local laws to you.',
      sources: [{ document: 'terms', section: '1. Our Services' }],
    },
  ],
  dataCollection: {
    text: 'The Wikimedia Foundation says it collects very little personal information, and a standard account usually needs only a username and password. It automatically receives your IP address, device and browser details and the pages you visit, and it uses cookies and similar tools. In most cases personal information is deleted, aggregated or de-identified after 90 days.',
    sources: [
      { document: 'privacy', section: 'Welcome!' },
      { document: 'privacy', section: 'Account Information & Registration' },
      { document: 'privacy', section: 'IP Addresses' },
      { document: 'privacy', section: 'Information We Receive Automatically' },
      { document: 'privacy', section: 'Information We Collect' },
      { document: 'privacy', section: 'How Long Do We Keep Your Data?' },
    ],
  },
  userRights: {
    text: 'You can ask the Wikimedia Foundation to show you, update, remove or give you a copy of your personal information, and it will respond in line with the law that applies. If you have a registered account, you can also update some information in your preferences and download your account data yourself.',
    sources: [{ document: 'privacy', section: 'Your rights' }],
  },
  liability: {
    text: 'Where the law allows this limit, the most the Wikimedia Foundation will pay is $1,000 in total. Legal claims go to courts in San Francisco County, California, unless the courts where you live do not accept that rule. You must file within the legal time limit or one year after the facts could reasonably have been discovered, whichever comes first.',
    sources: [
      { document: 'terms', section: '16. Limitation on Liability' },
      { document: 'terms', section: '14. Disputes and Jurisdiction' },
    ],
  },
  termination: {
    text: 'You can stop using Wikipedia at any time. The Wikimedia Foundation or the volunteer community can block or ban accounts in certain circumstances, but your public contributions stay up, subject to its policies, and you can still read public pages. The Foundation can also suspend or end its services at any time, with or without a reason or notice.',
    sources: [{ document: 'terms', section: '13. Termination' }],
  },
}
