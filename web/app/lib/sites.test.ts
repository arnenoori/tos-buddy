import assert from 'node:assert/strict'
import { test } from 'node:test'
import { findSiteByUrl, sites } from './sites'

void test('finds a site from any address on it', () => {
  assert.equal(findSiteByUrl('https://www.google.com/search?q=x')?.name, 'Google')
  assert.equal(findSiteByUrl('https://open.spotify.com/album/1')?.name, 'Spotify')
  assert.equal(findSiteByUrl('zoom.us')?.name, 'Zoom')
  for (const typed of ['  google.com ', 'google.com.', 'google.com/?next=https://a.b', 'GOOGLE.com:443']) {
    assert.equal(findSiteByUrl(typed)?.name, 'Google', typed)
  }
})

void test('does not match a different site that looks alike', () => {
  assert.equal(findSiteByUrl('https://notgoogle.com'), undefined)
  assert.equal(findSiteByUrl('https://google.com.example.org'), undefined)
  for (const typed of ['not a url', 'javascript://google.com', 'file:///google.com', '']) {
    assert.throws(() => findSiteByUrl(typed), typed)
  }
})

void test('every summary names a source for every statement', () => {
  for (const site of sites) {
    const { dataCollection, liability, risks, termination, userRights } = site
    for (const statement of [...risks, dataCollection, liability, termination, userRights]) {
      assert.ok(statement.sources.length > 0, `${site.name}: ${statement.text}`)
    }
  }
  assert.equal(new Set(sites.map(({ slug }) => slug)).size, sites.length)
})
