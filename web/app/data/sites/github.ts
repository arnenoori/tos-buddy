import type { Site } from './types'

export const github: Site = {
  slug: 'github',
  name: 'GitHub',
  url: 'https://github.com',
  category: 'Technology',
  description: 'A host for code and other project files, in public or private repositories where people can work together.',
  terms: {
    url: 'https://docs.github.com/en/site-policy/github-terms/github-terms-of-service',
    dated: '2026-04-27',
  },
  privacy: {
    url: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
    dated: '2026-04-27',
  },
  readOn: '2026-12-24',
  verdict:
    'You own what you post, and GitHub says it treats private repositories as confidential. On individual plans, GitHub and its affiliates may train AI on what its AI features receive, including code in your workspace, and on the results, unless you opt out in your account settings.',
  risks: [
    {
      text: 'On individual plans, GitHub and its affiliates, including Microsoft, may train AI on what its AI features receive, including code in your workspace, and on the results, unless you opt out in your account settings.',
      sources: [
        { document: 'terms', section: '3. Access' },
        { document: 'terms', section: '1. Applicability' },
        { document: 'terms', section: '3. Development and Improvement Using Your Input and Output' },
        { document: 'terms', section: 'A. Definitions' },
      ],
    },
    {
      text: 'The terms also let GitHub and its affiliates train AI on content you post publicly, such as code in public repositories, and the AI opt-out does not cover this.',
      sources: [
        { document: 'terms', section: '4. License Grant to Us' },
        { document: 'terms', section: '3. Development and Improvement Using Your Input and Output' },
      ],
    },
    {
      text: 'GitHub staff may access private repositories without your consent in listed cases, such as security, checks for malware, support requests from the owner and legal obligations.',
      sources: [{ document: 'terms', section: '3. Access' }],
    },
    {
      text: 'GitHub says it does not sell your data, but its California disclosure lists identifiers, online activity and inferences as "shared" with advertising networks, data analytics providers and social networks over a 12-month period.',
      sources: [
        { document: 'privacy', section: 'What are your cookie choices and controls?' },
        { document: 'privacy', section: 'Mandatory Disclosures' },
      ],
    },
    {
      text: 'GitHub can suspend or end your access at any time, with or without a reason and with or without notice.',
      sources: [{ document: 'terms', section: '3. GitHub May Terminate' }],
    },
  ],
  dataCollection: {
    text: 'GitHub collects account details, payment details for paid plans, and personal data in the code, files and AI inputs you provide. It also logs your IP address, device details and the pages you view. It may receive information about you from other users, public sources, partners and services you link to your account.',
    sources: [
      { document: 'privacy', section: 'From You' },
      { document: 'privacy', section: 'Automatically' },
      { document: 'privacy', section: 'From Third Parties' },
    ],
  },
  userRights: {
    text: 'Depending on where you live, you may have the right to see, correct, delete or get a copy of your data, which you can request by email. GitHub may keep some data for legal reasons. You can opt out of the sharing of your personal information through the "Do Not Share My Personal Information" link or the Global Privacy Control browser signal.',
    sources: [
      { document: 'privacy', section: 'What are your cookie choices and controls?' },
      { document: 'privacy', section: 'Your Privacy Rights' },
      { document: 'privacy', section: 'Exercising your Privacy Rights' },
    ],
  },
  liability: {
    text: 'GitHub says it is not liable for lost profits, lost data or indirect damages, and the terms name no dollar limit. You agree to cover claims and legal costs that arise from your use of the service, under certain conditions. Disputes go to the courts of San Francisco, California.',
    sources: [
      { document: 'terms', section: 'P. Limitation of Liability' },
      { document: 'terms', section: 'Q. Release and Indemnification' },
      { document: 'terms', section: '1. Governing Law' },
    ],
  },
  termination: {
    text: "You can cancel your account at any time in your settings. GitHub then deletes your profile and repositories within 90 days unless the law requires otherwise, though copies may stay in encrypted backups and GitHub does not delete what you added to other people's repositories or what others have forked. Monthly and yearly plans are not refunded, and they stay active until the end of the paid period.",
    sources: [
      { document: 'terms', section: '1. Account Cancellation' },
      { document: 'terms', section: '2. Upon Cancellation' },
      { document: 'terms', section: '3. Billing Schedule; No Refunds' },
    ],
  },
}
