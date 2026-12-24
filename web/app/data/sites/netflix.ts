import type { Site } from './types'

export const netflix: Site = {
  slug: 'netflix',
  name: 'Netflix',
  url: 'https://www.netflix.com',
  category: 'Entertainment',
  description: 'A service for watching shows and movies and playing games over the internet.',
  terms: { url: 'https://help.netflix.com/legal/termsofuse', dated: '2026-04-10' },
  privacy: { url: 'https://help.netflix.com/legal/privacy', dated: '2026-04-10' },
  readOn: '2026-12-24',
  verdict:
    'You can cancel Netflix at any time and keep watching until the end of the billing period, and payments are not refundable. Most disputes go to arbitration unless you opt out by email within 30 days of first becoming bound by the arbitration terms.',
  risks: [
    {
      text: 'To support ads, Netflix may collect information about your likely interests from advertisers and other companies, based on what you do on other websites and apps.',
      sources: [
        { document: 'privacy', section: 'The Categories of Personal Information We Collect' },
        { document: 'privacy', section: 'Where We Collect Personal Information From' },
      ],
    },
    {
      text: 'Netflix uses identifiers for its own marketing, and identifiers and location for targeted ads, in ways that may count as a "sale" or "sharing" of data under some US state privacy laws.',
      sources: [{ document: 'privacy', section: 'Categories of Personal Information Sold or Shared' }],
    },
    {
      text: 'You may not share your account with anyone outside your household unless you buy an Extra Member account.',
      sources: [{ document: 'terms', section: '1.4. Account Sharing' }],
    },
    {
      text: 'Netflix may change its prices and plans with at least one month of notice, and you can cancel before the change takes effect.',
      sources: [{ document: 'terms', section: '2.7. Changes to the Price and Subscription Plans' }],
    },
    {
      text: 'Most disputes must go to individual arbitration, with exceptions such as small claims court, unless you opt out by email within 30 days of first becoming bound by the arbitration terms.',
      sources: [
        { document: 'terms', section: '(a) Scope of Arbitration Agreement' },
        { document: 'terms', section: '(j) Your 30-Day Right to Opt Out' },
      ],
    },
  ],
  dataCollection: {
    text: 'Netflix collects contact and payment details, what you watch, play and search for, and voice recordings when you use voice features. It also collects device and network details, including your IP address, which can show your general location. Some data may come from partners such as your TV maker or internet provider.',
    sources: [
      { document: 'privacy', section: 'The Categories of Personal Information We Collect' },
      { document: 'privacy', section: 'Where We Collect Personal Information From' },
    ],
  },
  userRights: {
    text: 'You can ask for a copy of your data, correct it or ask Netflix to delete it, subject to legal exceptions. If your profile is eligible for behavioral ads, you can turn them off in your account settings, and you will still see other ads. Under some US state laws you can also opt out of the sale or sharing of your data through a link on netflix.com, though this does not stop all behavioral ads.',
    sources: [
      { document: 'privacy', section: 'Your Privacy Rights' },
      { document: 'privacy', section: 'Advertising Choices' },
    ],
  },
  liability: {
    text: 'To the extent the law allows, Netflix says it is not liable to you for damages of any kind, and the terms name no dollar limit. Rights that the law does not let you give up still apply. As far as the law allows, you also give up class actions, even if you opt out of arbitration.',
    sources: [
      { document: 'terms', section: '5. Disclaimers of Warranties and Limitations on Liability' },
      { document: 'terms', section: '6.1. Class, Consolidated, and Representative Action Waiver' },
      { document: 'terms', section: '(j) Your 30-Day Right to Opt Out' },
    ],
  },
  termination: {
    text: 'Your subscription renews until you cancel, which you can do at any time, and you keep access until the end of the billing period. There are no refunds for partly used periods, though Netflix may choose to give credits. Netflix may end or restrict your use if you break the terms or use the service illegally or fraudulently.',
    sources: [
      { document: 'terms', section: '2.1. Subscription Autorenewal and Billing' },
      { document: 'terms', section: '2.6. Cancellation' },
      { document: 'terms', section: '2.8. No Refunds' },
      { document: 'terms', section: '1.8. Usage Rights and Restrictions' },
    ],
  },
}
