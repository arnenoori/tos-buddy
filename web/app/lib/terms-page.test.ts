import { expect, test } from 'bun:test';
import { OTHER, parseSummary, PRIVACY, rankTermsPage, sortTermsLinks, TERMS } from './terms-page';

test.each([
  [TERMS, 'Legal', 'https://example.com/terms_of_service'],
  [TERMS, 'Legal', 'https://example.com/TermsOfUse.html'],
  [TERMS, 'Our TOS', 'https://example.com/legal'],
  [TERMS, 'Terms & Privacy', 'https://example.com/legal'],
  [TERMS, 'User Agreement', 'https://example.com/legal'],
  [PRIVACY, 'Privacy Policy', 'https://example.com/terms/privacy'],
  [PRIVACY, 'Legal', 'https://example.com/privacy_policy'],
  [OTHER, 'Photos', 'https://example.com/photos'],
])('ranks %i for "%s" at %s', (rank, text, href) => {
  expect(rankTermsPage(text, href)).toBe(rank);
});

test('opens the terms first, however many other links there are', () => {
  const links = [
    ...Array.from({ length: 20 }, (_, i) => ({ href: `https://example.com/photos/${i}`, text: 'Photos' })),
    { href: 'https://example.com/privacy', text: 'Privacy' },
    ...Array.from({ length: 20 }, (_, i) => ({ href: `https://example.com/terms_for_sellers/${i}`, text: 'Terms' })),
    { href: 'https://example.com/terms_of_use', text: 'Legal' },
  ];
  const sorted = sortTermsLinks(links);
  expect(sorted[0]).toEqual({ href: 'https://example.com/terms_of_use', rank: TERMS });
  expect(sorted[21].rank).toBe(PRIVACY);
});

test('an answer without content is not a summary', () => {
  for (const answer of ['', '{}', 'json\n{}', 'null', '{"summary":{},"potentialDangers":[]}', '{"summary":{"UserRights":""}}', 'Sorry, I']) {
    expect(parseSummary(answer)).toBeNull();
  }
  expect(parseSummary('json\n{"summary":{"UserRights":"You may leave."}}')).toEqual({ summary: { UserRights: 'You may leave.' } });
  expect(parseSummary('{"summary":{},"overallAssessment":"Fair."}')).not.toBeNull();
});
