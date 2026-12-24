import type { Site } from './types'

export const zoom: Site = {
  slug: 'zoom',
  name: 'Zoom',
  url: 'https://www.zoom.com',
  otherHosts: ['zoom.us'],
  category: 'Business',
  description: 'A service for online meetings, webinars and messaging.',
  terms: { url: 'https://www.zoom.com/en/trust/terms/', dated: '2026-12-07' },
  privacy: { url: 'https://www.zoom.com/en/trust/privacy/privacy-statement/', dated: '2026-12-07' },
  readOn: '2026-12-24',
  verdict:
    'Zoom says it does not use your audio, video, chat or attachments to train AI models unless that is authorized in your account settings. Paid plans usually renew automatically, and payments are generally not refundable.',
  risks: [
    {
      text: 'Paid plans renew automatically unless you give notice at least 30 days before renewal, or your order form or the law says otherwise.',
      sources: [{ document: 'terms', section: '14.1 Term; Automatic Renewal' }],
    },
    {
      text: 'Payments cannot be canceled during your current term and are not refundable, unless Zoom agrees, the law requires it or your order form says so.',
      sources: [{ document: 'terms', section: '12.2 Non-Cancelable and Non-Refundable Charges' }],
    },
    {
      text: 'The person or organization whose account hosts a meeting can view its recordings and transcripts and, depending on settings, some messages, including direct messages if archiving is on.',
      sources: [{ document: 'privacy', section: 'Who Can See, Share, and Process My Personal Data?' }],
    },
    {
      text: 'Most disputes go to individual arbitration instead of court, unless you opt out by email within 30 days of creating your account.',
      sources: [
        { document: 'terms', section: '27. DISPUTE RESOLUTION, ARBITRATION AGREEMENT, AND CLASS ACTION WAIVER' },
        { document: 'terms', section: '27.2 Exceptions to Arbitration' },
        { document: 'terms', section: '27.11 Opt-Out' },
      ],
    },
    {
      text: 'Zoom may let advertising and analytics services use your activity on its website or app, which some US state laws may treat as a sale or sharing of data; you can opt out.',
      sources: [
        { document: 'privacy', section: 'California & Other U.S. States Notice at Collection' },
        { document: 'privacy', section: 'California & Other U.S. State Privacy Rights' },
      ],
    },
  ],
  dataCollection: {
    text: 'Zoom collects account, profile and device details and information about how you use it, such as when you join a meeting and who you message. It also processes what you share, which may include audio, video, chat, transcripts and files. Zoom says its employees do not access or use that content unless the hosting account owner authorizes it or it is needed for legal, safety, security or support reasons.',
    sources: [{ document: 'privacy', section: 'What Personal Data Do We Receive?' }],
  },
  userRights: {
    text: 'You can ask Zoom what personal data it has about you and ask it to correct or delete it, and Zoom says it will do so as the law that applies to you requires. People in some US states can also opt out of data being shared for targeted advertising, and people in the EEA, Switzerland and the UK can ask Zoom to stop or restrict processing in certain circumstances. You can opt out of marketing messages.',
    sources: [
      { document: 'privacy', section: 'Privacy Rights and Choices' },
      { document: 'privacy', section: 'California & Other U.S. State Privacy Rights' },
      { document: 'privacy', section: 'European Data Protection Specific Information' },
    ],
  },
  liability: {
    text: 'As far as the law allows, Zoom limits what it owes you to what you paid for the service, if anything, in the 12 months before the problem. Where the law permits, most claims must be filed within one year.',
    sources: [
      { document: 'terms', section: '26. LIMITATION ON LIABILITY' },
      { document: 'terms', section: '27.10 Requirement to File Within One Year' },
    ],
  },
  termination: {
    text: 'If you cancel a subscription with proper notice, it ends on the last day of the current term. Zoom can suspend or end your service immediately if you break its terms, or end the agreement for any reason with 30 business days’ notice. After the agreement ends, you have 30 days to retrieve your content.',
    sources: [
      { document: 'terms', section: '14.2 Customer Termination' },
      { document: 'terms', section: '14.3 Zoom Termination Rights and Suspension' },
      { document: 'terms', section: '14.5 Deletion and Access to Customer Content After Termination' },
    ],
  },
}
