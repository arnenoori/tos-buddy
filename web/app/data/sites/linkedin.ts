import type { Site } from './types'

export const linkedin: Site = {
  slug: 'linkedin',
  name: 'LinkedIn',
  url: 'https://www.linkedin.com',
  category: 'Social',
  description: 'A social network for professionals to connect, find jobs and share news.',
  terms: { url: 'https://www.linkedin.com/legal/user-agreement', dated: '2025-11-03' },
  privacy: { url: 'https://www.linkedin.com/legal/privacy-policy', dated: '2025-11-03' },
  readOn: '2026-12-24',
  verdict:
    'LinkedIn may use your personal data to train AI models and to target ads, and gives you settings for choices such as personalized ads and who sees your posts. If you close your account, it generally deletes the account information within 30 days, with some exceptions.',
  risks: [
    {
      text: 'LinkedIn may use your personal data to develop and train AI models, depending on the services you use and the choices you make in your settings.',
      sources: [{ document: 'privacy', section: '2. How We Use Your Data' }],
    },
    {
      text: 'LinkedIn may share your public posts with affiliates including Microsoft to develop their services, and your personal data to improve their advertising services, subject to its European Regional Privacy Notice.',
      sources: [{ document: 'privacy', section: '3.4 Related Services' }],
    },
    {
      text: 'Ads can be targeted using your profile, your activity on and off LinkedIn, and guesses such as your age; you have choices about personalized ads but cannot turn off all ads.',
      sources: [{ document: 'privacy', section: '2.4 Advertising' }],
    },
    {
      text: 'Customers of LinkedIn’s premium services can export limited details from your profile, such as your name, headline and current company, unless you opt out.',
      sources: [{ document: 'privacy', section: '2.2 Premium Services' }],
    },
    {
      text: 'If you buy a subscription, you are charged automatically at the start of each period unless you cancel before the renewal date.',
      sources: [{ document: 'terms', section: '2.3 Payment' }],
    },
  ],
  dataCollection: {
    text: 'LinkedIn collects what you provide, such as your profile, posts and job applications, and logs how you use the service, which may include who you message and when. It also gets data about you from others, including people who sync their calendars, Microsoft, and sites that use LinkedIn’s plugins, ads or cookies.',
    sources: [
      { document: 'privacy', section: 'Profile' },
      { document: 'privacy', section: 'Posting and Uploading' },
      { document: 'privacy', section: '1.3 Service Use' },
      { document: 'privacy', section: '1.6 Communications' },
      { document: 'privacy', section: 'Contact and Calendar Information' },
      { document: 'privacy', section: 'Related Companies and Other Services' },
      { document: 'privacy', section: '1.8 Sites and Services of Others' },
    ],
  },
  userRights: {
    text: 'You can ask LinkedIn for a copy of your personal data, and ask it to correct, delete, limit or stop using that data, which it considers under the laws that apply. After you close your account, what you shared with others stays visible, and some data is kept for reasons such as legal duties, disputes and security.',
    sources: [
      { document: 'privacy', section: '4.2 Rights to Access and Control Your Personal Data' },
      { document: 'privacy', section: '4.3 Account Closure' },
    ],
  },
  liability: {
    text: 'As far as the law allows, LinkedIn limits what it owes you to the total fees you paid or owe for its services, or US $1,000; the terms do not say which of the two applies. The limit does not apply to some cases, such as death, personal injury, fraud or gross negligence. If you live outside the EU, EEA and Switzerland, disputes can only go to courts in Santa Clara County, California.',
    sources: [
      { document: 'terms', section: '4.2 Exclusion of Liability' },
      { document: 'terms', section: '4.3 Basis of the Bargain; Exclusions' },
      { document: 'terms', section: '6. Governing Law and Dispute Resolution' },
    ],
  },
  termination: {
    text: 'Either you or LinkedIn can end the agreement at any time with notice to the other. LinkedIn can also restrict, suspend or close your account if you break its terms or the law, or misuse the service. Refunds follow a separate LinkedIn refund policy, which these documents do not set out.',
    sources: [
      { document: 'terms', section: '5. Termination' },
      { document: 'terms', section: '3.4 Limits' },
      { document: 'terms', section: '2.3 Payment' },
    ],
  },
}
