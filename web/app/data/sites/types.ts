export type Category = 'Technology' | 'Entertainment' | 'Social' | 'Business' | 'Education' | 'Shopping' | 'Finance'

/** Where a statement comes from: the document, and the heading of the section as printed there. */
export interface Source {
  document: 'terms' | 'privacy'
  section: string
}

export interface Statement {
  text: string
  sources: Array<Source>
}

export interface Site {
  slug: string
  name: string
  /** The site's own address, as an origin. */
  url: string
  /** Other domains the same company serves the site from. */
  otherHosts?: Array<string>
  category: Category
  /** What the site is, in one plain sentence. */
  description: string
  terms: { url: string; /** The date printed on the document, YYYY-MM-DD, or null when it prints none. */ dated: string | null }
  privacy: { url: string; dated: string | null }
  /** The day we read both documents, YYYY-MM-DD. */
  readOn: string
  /** The short answer: what a person should know first. */
  verdict: string
  risks: Array<Statement>
  dataCollection: Statement
  userRights: Statement
  liability: Statement
  termination: Statement
}
