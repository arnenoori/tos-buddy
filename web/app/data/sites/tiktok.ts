import type { Site } from './types'

export const tiktok: Site = {
  slug: 'tiktok',
  name: 'TikTok',
  url: 'https://www.tiktok.com',
  category: 'Social',
  description: 'A platform for making, watching and sharing videos and other content, run in the US by TikTok USDS Joint Venture LLC.',
  terms: { url: 'https://www.tiktok.com/legal/page/us/terms-of-service/en', dated: '2026-07-15' },
  privacy: { url: 'https://www.tiktok.com/legal/page/us/privacy-policy/en', dated: '2026-12-21' },
  readOn: '2026-12-24',
  verdict:
    'You still own what you post, but TikTok gets broad rights to use it, including to train its machine learning models. You can ask for a copy of your data, have it corrected or deleted, and manage some of the ads you see.',
  risks: [
    {
      text: 'You give TikTok a free, irrevocable license to use your content, including messages and AI prompts, for purposes such as running the platform and training its machine learning models, subject to your settings.',
      sources: [{ document: 'terms', section: '3.5 Ownership of content and grant of licenses' }],
    },
    {
      text: 'Advertisers and other partners tell TikTok what you do elsewhere, such as pages you visit and things you buy, to help target and measure ads, depending on your ads settings.',
      sources: [{ document: 'privacy', section: 'Information From Other Sources' }],
    },
    {
      text: 'TikTok may collect faceprints and voiceprints from your content, and says it will first ask for permission where the law requires it.',
      sources: [{ document: 'privacy', section: 'Automatically Collected Information' }],
    },
    {
      text: 'TikTok can suspend or ban your account at any time, without notice and at its sole discretion, though you can appeal.',
      sources: [{ document: 'terms', section: '5.2 TikTok USDS Joint Venture’s rights' }],
    },
    {
      text: 'TikTok can show your name, profile picture and username with ads and sponsored content you interact with, without paying you, unless you have a separate commercial agreement.',
      sources: [{ document: 'terms', section: '3.8 Permissions you give TikTok USDS Joint Venture' }],
    },
  ],
  dataCollection: {
    text: 'TikTok collects what you give it, such as account details, posts, messages, AI prompts and purchases, and it may collect content before you save or publish it. It also automatically collects how you use the app, device details, keystroke patterns and approximate location, and may collect precise location if you turn on location services for the app. It shares information with service providers and business partners, including advertising partners, and may share it within its corporate group.',
    sources: [
      { document: 'privacy', section: 'Information You Provide' },
      { document: 'privacy', section: 'Automatically Collected Information' },
      { document: 'privacy', section: 'Service Providers and Business Partners' },
      { document: 'privacy', section: 'Within Our Corporate Group' },
    ],
  },
  userRights: {
    text: 'You can ask to see, correct or delete the information TikTok has about you, and appeal its decision on your request. In the app settings you can request a copy of your data, delete your account and manage how your activity elsewhere is used for ads. TikTok does not currently respond to "do not track" signals from browsers.',
    sources: [{ document: 'privacy', section: 'Your Rights and Choices' }],
  },
  liability: {
    text: 'As far as the law allows, the most TikTok will pay is $100 or what you paid it in the past 12 months, whichever is greater. You must first try to settle a dispute informally, and any legal case must start within one year of the event behind it. Cases can only go to the federal court for the Central District of California or the state court in Los Angeles County, under California law.',
    sources: [
      { document: 'terms', section: '4. Limitation of liability' },
      { document: 'terms', section: '8.1 Informal resolution process first' },
      { document: 'terms', section: '8.2 Exclusive venue' },
      { document: 'terms', section: '8.3 One year limitation period / limitation on legal action' },
    ],
  },
  termination: {
    text: 'You can delete your account, but content that other users have built into their own posts stays public, and some of the terms still apply to you. TikTok can also suspend or ban accounts without notice. The two documents we read do not explain refunds.',
    sources: [
      { document: 'terms', section: '5.1 Your rights' },
      { document: 'terms', section: '3.6 Removing or restricting Your Content' },
      { document: 'terms', section: '5.2 TikTok USDS Joint Venture’s rights' },
    ],
  },
}
