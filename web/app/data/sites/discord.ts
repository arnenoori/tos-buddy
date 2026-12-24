import type { Site } from './types'

export const discord: Site = {
  slug: 'discord',
  name: 'Discord',
  url: 'https://discord.com',
  category: 'Social',
  description: 'An app for talking with friends and communities by text, voice and video.',
  terms: { url: 'https://discord.com/terms', dated: '2026-12-15' },
  privacy: { url: 'https://discord.com/privacy', dated: '2026-12-15' },
  readOn: '2026-12-24',
  verdict:
    'Discord says it does not sell your personal information, and voice and video calls are designed to be end-to-end encrypted. If you live in the US or Canada, most disputes go to arbitration instead of court unless you opt out by email in time.',
  risks: [
    {
      text: 'In the US and Canada, most disputes go to arbitration without a jury, unless you email an opt-out within 30 days of signing up or of December 22, 2026, whichever is later.',
      sources: [{ document: 'terms', section: 'Settling disputes between you and Discord' }],
    },
    {
      text: 'Server admins decide who can see a server, so what you post there may be open to anyone and may appear in search engine results.',
      sources: [
        { document: 'terms', section: 'What you can expect from us' },
        { document: 'privacy', section: 'How we disclose your information' },
      ],
    },
    {
      text: 'Discord may use what you post in larger spaces to develop and improve its services, including safety features, and its settings let you limit this.',
      sources: [
        { document: 'privacy', section: 'A little bit about Discord' },
        { document: 'privacy', section: 'How to control your privacy' },
      ],
    },
    {
      text: 'Where the law allows, Discord can suspend or close your account at its discretion, though it says it will give advance notice if that is reasonable or legally required.',
      sources: [{ document: 'terms', section: 'Term & Termination' }],
    },
    {
      text: 'Except where the law prohibits it, you must start any claim within one year of it arising and cannot bring it as part of a class action.',
      sources: [{ document: 'terms', section: 'Settling disputes between you and Discord' }],
    },
  ],
  dataCollection: {
    text: 'Discord collects your contact details, birthday, messages, files, device details and activity, such as the servers you visit and sometimes the game you are playing. It may also receive information about you from advertisers, partners and data providers. It generally does not access or store the contents of voice or video calls.',
    sources: [
      { document: 'privacy', section: 'Information you provide to us' },
      { document: 'privacy', section: 'Information we collect automatically' },
      { document: 'privacy', section: 'Information we receive from other sources' },
    ],
  },
  userRights: {
    text: 'You can request a copy of your data in settings and should receive it within 30 days. You can edit or delete your messages while you still have access to the space they are in, or delete your account, though Discord may keep some content. Settings also let you limit how your data is used for personalization, sponsored content and improving Discord.',
    sources: [{ document: 'privacy', section: 'How to control your privacy' }],
  },
  liability: {
    text: 'Where the law allows a limit, the most Discord will owe you is what you paid it in the three months before your claim or $100, whichever is greater. It also excludes losses such as lost data and service interruptions where the law allows.',
    sources: [{ document: 'terms', section: 'Limitation of liability' }],
  },
  termination: {
    text: 'You can delete your account in settings at any time. Discord may close accounts that have been inactive for more than two years, and you can appeal if it suspends or closes yours for breaking its rules. These documents do not explain refunds for paid features and point to separate Paid Services Terms.',
    sources: [
      { document: 'terms', section: 'Term & Termination' },
      { document: 'terms', section: 'Appeals' },
      { document: 'terms', section: 'Discord’s paid services' },
    ],
  },
}
