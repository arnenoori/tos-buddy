import type { Site } from './types'

export const google: Site = {
  slug: 'google',
  name: 'Google',
  url: 'https://www.google.com',
  category: 'Technology',
  description: 'Apps, sites, platforms and devices such as Search, Maps, YouTube, Gmail and Android.',
  terms: { url: 'https://policies.google.com/terms?hl=en-US&gl=US', dated: '2026-07-30' },
  privacy: { url: 'https://policies.google.com/privacy?hl=en-US&gl=US', dated: '2026-12-10' },
  readOn: '2026-12-24',
  verdict:
    'Google collects information about what you do in its services and on other sites and apps that use its tools, and may use it for personalized ads, depending on your settings. It says it does not sell your personal information, and you can export or delete the information in your Google Account.',
  risks: [
    {
      text: "Websites and apps that use Google's ad or analytics tools share information about your visits with Google, even when you browse in Chrome's Incognito mode.",
      sources: [{ document: 'privacy', section: 'activity on third-party sites and apps that use our services' }],
    },
    {
      text: 'Depending on your settings, Google may show you ads based on your interests and activity, such as your searches, and you can turn personalized ads off in My Ad Center.',
      sources: [
        { document: 'privacy', section: 'Provide personalized services, including content and ads' },
        { document: 'privacy', section: 'U.S. state law requirements' },
      ],
    },
    {
      text: "Google's automated systems analyze your content, but it says Gmail, Drive and Photos content is not used for personalized ads unless you let other Google services use it.",
      sources: [
        { document: 'terms', section: 'Purpose' },
        { document: 'privacy', section: 'Protect Google, our users, and the public' },
        { document: 'privacy', section: 'Provide personalized services, including content and ads' },
      ],
    },
    {
      text: 'You keep ownership of your content, but you let Google use and adapt it to run, improve and develop services, and use what you share publicly to promote them.',
      sources: [
        { document: 'terms', section: 'License' },
        { document: 'terms', section: 'Rights' },
        { document: 'terms', section: 'Purpose' },
      ],
    },
    {
      text: 'Google may collect information that is publicly available online to help train its AI models.',
      sources: [{ document: 'privacy', section: 'publicly accessible sources' }],
    },
  ],
  dataCollection: {
    text: 'Google collects account details such as your name, and the content you create, upload or receive, including emails and photos. It also collects device details, your location, and activity that may include your searches, the videos you watch and your purchases. The types of location data it collects depend in part on your device and account settings.',
    sources: [
      { document: 'privacy', section: 'Things you create or provide to us' },
      { document: 'privacy', section: 'Your apps, browsers & devices' },
      { document: 'privacy', section: 'Your activity' },
      { document: 'privacy', section: 'Your location information' },
    ],
  },
  userRights: {
    text: 'You can review and update your information, export a copy, and delete single items, whole products or your entire Google Account. You can also turn off personalized ads. Google keeps some data longer when it needs it for business or legal purposes, such as security or financial records.',
    sources: [
      { document: 'privacy', section: 'Managing, reviewing, and updating your information' },
      { document: 'privacy', section: 'Exporting, removing & deleting your information' },
      { document: 'privacy', section: 'U.S. state law requirements' },
      { document: 'privacy', section: 'Retaining your information' },
    ],
  },
  liability: {
    text: "To the extent the law allows, Google's total liability is limited to $200 or the fees you paid for the service in the 12 months before the dispute, whichever is greater. The terms do not limit liability for gross negligence or willful misconduct. Disputes are decided under California law in the courts of Santa Clara County, California.",
    sources: [
      { document: 'terms', section: 'For all users' },
      { document: 'terms', section: 'Settling disputes, governing law, and courts' },
    ],
  },
  termination: {
    text: 'You can stop using Google or close your account at any time. Google may suspend or delete your account if you seriously or repeatedly break its rules, if the law requires it, or if your conduct causes harm. It says it gives advance notice when reasonably possible, with some exceptions, and you can appeal.',
    sources: [
      { document: 'terms', section: 'Suspending or terminating your access to Google services' },
      { document: 'terms', section: 'Taking action in case of problems' },
      { document: 'terms', section: 'About these terms' },
    ],
  },
}
