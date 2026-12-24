import type { Site } from './types'

export const twitch: Site = {
  slug: 'twitch',
  name: 'Twitch',
  url: 'https://www.twitch.tv',
  category: 'Entertainment',
  description: 'A service for live streaming, recorded video and chat, run by a subsidiary of Amazon.',
  terms: { url: 'https://www.twitch.tv/p/en/legal/terms-of-service/', dated: '2026-08-12' },
  privacy: { url: 'https://www.twitch.tv/p/en/legal/privacy-notice/', dated: '2026-08-12' },
  readOn: '2026-12-24',
  verdict:
    'Twitch gets broad rights to use what you stream or post, and it may share personal information with its parent company, Amazon. You can delete your account at any time, and Twitch says it is not in the business of selling its users\' personal information.',
  risks: [
    {
      text: 'Twitch may combine your personal information with information about Amazon customers, and both companies may use the result to run, develop and improve their products.',
      sources: [{ document: 'privacy', section: 'When Twitch Discloses Personal Information' }],
    },
    {
      text: 'As far as the law allows, Twitch can end or suspend your access without notice and for any reason, including access to subscriptions and other things you bought.',
      sources: [{ document: 'terms', section: '18. Termination' }],
    },
    {
      text: 'You give Twitch a royalty-free license to your content, likeness and voice for as long as the law allows, though for streams and videos it ends some time after deletion, with exceptions.',
      sources: [{ document: 'terms', section: 'a. License to Twitch & Other Twitch Users' }],
    },
    {
      text: 'To show you ads outside Twitch, it may share details such as your email address or a device identifier with ad partners, to match with information they may have about you.',
      sources: [{ document: 'privacy', section: 'Advertisers and Analytics Providers' }],
    },
    {
      text: 'Twitch uses personal information to test and improve its technology, which includes using data to develop its generative AI models.',
      sources: [{ document: 'privacy', section: 'How Twitch Uses Personal Information' }],
    },
  ],
  dataCollection: {
    text: 'Twitch collects what you provide, which may include your name, email address, date of birth, billing details, chats and the content you upload. It automatically records your IP address, device and browser details and how you use Twitch. It may also get information from other sources, such as advertisers, games you use and social networks you connect.',
    sources: [{ document: 'privacy', section: 'Personal Information Twitch Collects About You' }],
  },
  userRights: {
    text: "You can contact Twitch to review, update, delete or limit the use of information you gave it. Other rights, such as getting a copy of your data or moving it to another service, depend on the law where you live. The Privacy Choices page explains your options, including how to opt out of advertisers' practices, but Twitch does not respond to Do Not Track signals from browsers.",
    sources: [
      { document: 'privacy', section: 'Data Subject Rights and Your Choices' },
      { document: 'privacy', section: 'Advertisers and Analytics Providers' },
      { document: 'privacy', section: 'Do Not Track' },
    ],
  },
  liability: {
    text: 'As far as the law allows, the most Twitch will pay is $100 or what you paid to access Twitch in the 12 months before the claim, whichever is greater. Where the law permits, you must send a notice and allow 60 days for informal talks before suing, and start any claim within one year. Lawsuits go to a federal court for Northern California or a state court in San Francisco County, except that consumers in the EU, EEA, UK and Switzerland use courts where they live.',
    sources: [
      { document: 'terms', section: 'c. Limitation of Liability and Damages' },
      { document: 'terms', section: 'd. Informal Resolution' },
      { document: 'terms', section: 'e. Applicable Law and Jurisdiction' },
      { document: 'terms', section: 'f. Claims' },
    ],
  },
  termination: {
    text: 'You can leave at any time by deleting your account or no longer using Twitch. After you close your account, Twitch may keep some information for the purposes in its privacy notice or as the law permits or requires. Paid products have separate Terms of Sale, and the two documents we read do not explain refunds.',
    sources: [
      { document: 'terms', section: '18. Termination' },
      { document: 'privacy', section: 'Account Closure and Deletion' },
      { document: 'terms', section: '1. Introduction; Your Agreement to these Terms of Service' },
    ],
  },
}
