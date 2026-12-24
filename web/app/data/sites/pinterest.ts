import type { Site } from './types'

export const pinterest: Site = {
  slug: 'pinterest',
  name: 'Pinterest',
  url: 'https://www.pinterest.com',
  category: 'Social',
  description: 'A site for finding ideas and saving them as Pins on boards.',
  terms: { url: 'https://policy.pinterest.com/en/terms-of-service', dated: '2026-11-12' },
  privacy: { url: 'https://policy.pinterest.com/en/privacy-policy', dated: '2026-11-12' },
  readOn: '2026-12-24',
  verdict:
    'You keep the rights to what you post, and you can ask for a copy of your data or have it deleted. Pinterest uses information such as Pins to train its AI models, and uses your activity to choose ads, with settings to control how activity outside Pinterest is used.',
  risks: [
    {
      text: 'Pinterest uses information such as Pins, no matter when they were posted, to train its machine learning and generative AI models.',
      sources: [{ document: 'privacy', section: 'How we use the info we collect' }],
    },
    {
      text: 'Pinterest may receive information about what you do elsewhere, such as visits to an advertiser’s site or purchases there, and might use it to show you ads.',
      sources: [{ document: 'privacy', section: '3. Our partners and advertisers share information with us' }],
    },
    {
      text: 'Pinterest and its users can use, change and make money from what you post without owing you payment, and may keep using shared copies after you delete it.',
      sources: [
        { document: 'terms', section: 'b. How we and other users can use your User Content' },
        { document: 'terms', section: 'c. How long we keep your User Content' },
      ],
    },
    {
      text: 'Pinterest monitors your activity and messages to detect spam and enforce its rules, and may use automated tools to scan messages for harmful or unlawful content.',
      sources: [{ document: 'privacy', section: 'How we use the info we collect' }],
    },
    {
      text: 'Most disputes go to individual arbitration unless you opt out by email within 30 days of first becoming subject to it, except for consumers in the EEA, Switzerland and the UK.',
      sources: [{ document: 'terms', section: '11. Arbitration' }],
    },
  ],
  dataCollection: {
    text: 'Pinterest collects account details such as your name, email address, birthday and gender, along with your Pins, comments, messages, searches and device details. It uses your activity, what you told it when you signed up and information from partners and advertisers to make guesses about your interests, and may infer things like your education. It estimates your rough location from your IP address, and where precise location is offered, sharing it is your choice.',
    sources: [
      { document: 'privacy', section: '1. When you give it to us or give us permission to obtain it' },
      { document: 'privacy', section: '2. We also get technical information through our Services' },
    ],
  },
  userRights: {
    text: 'You can request a copy of your information, correct it in your profile, or delete your data and account in settings. You can opt out of activities that some US state laws may class as targeted advertising, sharing or selling, though you will still see ads. People in the EEA, Switzerland and the UK have additional rights, such as objecting to direct marketing.',
    sources: [{ document: 'privacy', section: 'Your Rights and Choices' }],
  },
  liability: {
    text: 'Pinterest limits its total liability to you to $100, except for liability the law does not let it limit. Consumers in the EEA and UK get different terms, which generally cover foreseeable damage from a breach of important obligations.',
    sources: [{ document: 'terms', section: '10. Limitation of Liability' }],
  },
  termination: {
    text: 'You can delete your account at any time. Pinterest may suspend or end your access for any violation of its terms, and where appropriate it will give written notice and you may appeal. These documents do not cover refunds.',
    sources: [{ document: 'terms', section: '7. Termination' }],
  },
}
