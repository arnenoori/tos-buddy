import type { Site } from './types'

export const spotify: Site = {
  slug: 'spotify',
  name: 'Spotify',
  url: 'https://www.spotify.com',
  category: 'Entertainment',
  description: 'A streaming service for music, podcasts, audiobooks and videos, with free and paid options.',
  terms: { url: 'https://www.spotify.com/us/legal/end-user-agreement/', dated: '2026-09-04' },
  privacy: { url: 'https://www.spotify.com/us/legal/privacy-policy/', dated: '2026-07-01' },
  readOn: '2026-12-24',
  verdict:
    'Spotify uses data about how you use it to personalize recommendations and ads, and you can opt out of tailored ads. It gives everyone in the US the same rights to see, correct and delete personal data, and most disputes go to individual arbitration.',
  risks: [
    {
      text: 'Spotify may give account and usage data to advertising partners for more relevant ads on Spotify and elsewhere online, but it says it does not do this for users under 18.',
      sources: [{ document: 'privacy', section: '5. Disclosing your personal data' }],
    },
    {
      text: 'Spotify keeps your streaming history for as long as you have an account.',
      sources: [{ document: 'privacy', section: '6. Data retention' }],
    },
    {
      text: 'Spotify uses account and usage data, and voice recordings if you use voice features, to develop new features, which includes training machine learning models.',
      sources: [
        { document: 'privacy', section: '4. Our purpose for using your personal data' },
        { document: 'privacy', section: '3. Personal data we collect about you' },
      ],
    },
    {
      text: 'Most disputes must go to individual arbitration, with exceptions such as small claims court, and you give up jury trials and class actions to the extent the law allows.',
      sources: [
        { document: 'terms', section: 'Dispute resolution and arbitration' },
        { document: 'terms', section: 'Exceptions to arbitration' },
        { document: 'terms', section: 'Governing law, jurisdiction, class action waiver, and jury trial waiver' },
      ],
    },
    {
      text: 'You keep ownership of what you post, but you give Spotify a worldwide license to use, change and distribute it in connection with its service, and you cannot revoke it.',
      sources: [{ document: 'terms', section: 'Licenses that you grant to us' }],
    },
  ],
  dataCollection: {
    text: 'Spotify collects account details such as your email address and date of birth, what you search for and play, your playlists, device details and your general location. Voice recordings, messages to other users and precise location are collected only if you use those features or give permission. Some advertising and marketing partners also tell Spotify what they think your interests are.',
    sources: [{ document: 'privacy', section: '3. Personal data we collect about you' }],
  },
  userRights: {
    text: 'If you live in the US, you can download a copy of your data, correct it, ask for it to be deleted and opt out of tailored ads. Spotify may keep some data, for example to prevent fraud or meet a legal obligation. If you opt out of tailored ads, you will still get less relevant ones.',
    sources: [{ document: 'privacy', section: '2. Your personal data rights and controls' }],
  },
  liability: {
    text: "To the extent the law allows, Spotify's total liability is limited to what you paid it in the 12 months before the first claim or $30, whichever is greater. Where the law allows, you must also start a claim within one year of when you knew, or should have known, about the problem.",
    sources: [{ document: 'terms', section: 'Limitation of liability and time for filing a claim' }],
  },
  termination: {
    text: 'Most paid subscriptions continue until you cancel, which you can do at any time, and cancellation usually takes effect at the end of the billing period. Partial periods are not refunded unless the law or the terms say otherwise. Spotify can end a paid subscription with at least 14 days of notice. If it believes you broke the terms, it can suspend or end your access at any time, generally without a refund.',
    sources: [
      { document: 'terms', section: 'Payments and cancellation' },
      { document: 'terms', section: 'Suspending and terminating the Spotify Service' },
    ],
  },
}
