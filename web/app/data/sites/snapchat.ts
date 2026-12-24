import type { Site } from './types'

export const snapchat: Site = {
  slug: 'snapchat',
  name: 'Snapchat',
  url: 'https://www.snapchat.com',
  category: 'Social',
  description: 'An app from Snap Inc. for sending Snaps and Chats to friends, making voice and video calls, and sharing content publicly.',
  terms: { url: 'https://www.snap.com/terms', dated: '2026-09-21' },
  privacy: { url: 'https://values.snap.com/privacy/privacy-policy', dated: '2026-09-21' },
  readOn: '2026-12-24',
  verdict:
    'Snaps and Chats are deleted from Snap\'s servers by default, and Snap says it does not use private content you send to friends to show you ads. Anything you post publicly can be reused by Snap, other users and business partners without paying you.',
  risks: [
    {
      text: 'If you live in the US, posting publicly gives Snap, other users and business partners a permanent right to use that content commercially, including your face and voice, without paying you.',
      sources: [{ document: 'terms', section: '2. Rights You Grant Us' }],
    },
    {
      text: 'If you live in the US, most disputes go to individual arbitration, with no court trial or class action, unless you opt out of both rules in writing within 30 days of first becoming bound.',
      sources: [{ document: 'terms', section: '20. Arbitration, Class-Action Waiver and Jury Waiver' }],
    },
    {
      text: 'Snap cannot promise that content is deleted by a specific time, may keep copies for legal or abuse reasons, and warns that people who view your content can always save or screenshot it.',
      sources: [
        { document: 'privacy', section: 'How Long We Keep Your Information' },
        { document: 'privacy', section: 'Information We Collect' },
      ],
    },
    {
      text: 'Snap uses your activity to personalize content and ads, and this can include Snaps you save to Memories and your conversations with My AI.',
      sources: [{ document: 'privacy', section: 'How We Use Information' }],
    },
    {
      text: 'Content you save in Memories might become unavailable, for example after a technical fault or if Snap closes your account, so Snap recommends keeping a separate copy.',
      sources: [{ document: 'terms', section: '12. Memories' }],
    },
  ],
  dataCollection: {
    text: 'Snap collects your account details, the content you send or save, how you use the app, device details and location based on your IP address. If you give permission, it may also collect your phone contacts, photos and precise location. It also receives information from advertisers, services you link and other users who upload their contacts.',
    sources: [{ document: 'privacy', section: 'Information We Collect' }],
  },
  userRights: {
    text: 'You can view and edit most of your basic account information, delete some content or your whole account, and download a copy of your data. You can also change your advertising settings for a less personalized experience. Depending on where you live, you may have more rights, such as objecting to some uses of your data.',
    sources: [
      { document: 'privacy', section: 'Control Over Your Information' },
      { document: 'privacy', section: 'Region Specific Information' },
    ],
  },
  liability: {
    text: 'If you live in the US, the most Snap will pay is $100 or what you paid it in the 12 months before the event behind the claim, whichever is greater. Outside the US a separate agreement applies, with a limit of €100 or what you paid in the last 12 months, whichever is greater, except where local law does not allow it.',
    sources: [{ document: 'terms', section: '19. Limitation of Liability' }],
  },
  termination: {
    text: 'You can delete your account at any time. Snap can restrict, suspend or end your access for any reason and says it will try to give reasonable notice but cannot guarantee it. You can appeal if the reason is a Community Guidelines violation. Paid features such as Snapchat+ have their own terms, and the two documents we read do not explain refunds.',
    sources: [
      { document: 'terms', section: '16. Termination and Suspension' },
      { document: 'terms', section: '3. Additional Terms and Policies That May Apply' },
    ],
  },
}
