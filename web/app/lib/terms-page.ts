// Decides which of a website's pages hold its terms, and whether a summary of them says anything.

export const TERMS = 0;
export const PRIVACY = 1;
export const OTHER = 2;

/** Goes by the first text that says something: a link's words before its address, a title before a url. */
export function rankTermsPage(...texts: Array<string>): number {
  for (const text of texts) {
    // Not \b, which sees no word boundary in terms_of_service. "photos" is not about terms.
    if (/terms|(?<![a-z])tos(?![a-z])|user.?agreement/i.test(text)) {
      return TERMS;
    }
    if (/privacy/i.test(text)) {
      return PRIVACY;
    }
  }
  return OTHER;
}

/** Likely terms pages first, and among equals the shortest address: /terms before /terms/sellers/2019. */
export function sortTermsLinks(links: Array<{ href: string; text: string }>): Array<{ href: string; rank: number }> {
  return links
    .map(({ href, text }) => ({ href, rank: rankTermsPage(text, href) }))
    .sort((a, b) => a.rank - b.rank || a.href.length - b.href.length);
}

export interface Summary {
  category?: string;
  overallAssessment?: string;
  potentialDangers?: Array<string>;
  summary?: object | string;
}

/** The summary as an object, or null when the AI gave no usable answer. */
export function parseSummary(answer: string): Summary | null {
  try {
    const parsed = JSON.parse(answer.replace(/^json\s*/, ''));
    const { overallAssessment, potentialDangers, summary } = parsed;
    const sections = typeof summary === 'object' && summary ? Object.values(summary) : [summary];
    return [overallAssessment, ...sections, ...(potentialDangers ?? [])].some(Boolean) ? parsed : null;
  } catch {
    return null;
  }
}
