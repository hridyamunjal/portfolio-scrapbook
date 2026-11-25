import { describe, expect, it } from 'vitest'
import { EDUCATION, EXPERIENCE, LOOKING_FOR, MANIFESTO, NAV, PROFILE, PROJECTS, SNIPPETS } from './content'

describe('content integrity', () => {
  it('has unique project slugs and non-empty bullets', () => {
    const slugs = PROJECTS.map((p) => p.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    PROJECTS.forEach((p) => expect(p.bullets.length).toBeGreaterThan(0))
  })

  it('has no leftover TODO placeholders in visible copy', () => {
    const blob = JSON.stringify({ PROFILE, PROJECTS, EXPERIENCE, EDUCATION, MANIFESTO, SNIPPETS })
    expect(blob).not.toMatch(/TODO/)
  })

  it('gives every receipt at least one line and a total', () => {
    EXPERIENCE.forEach((e) => {
      expect(e.lines.length).toBeGreaterThan(0)
      expect(e.total.value).not.toBe('')
    })
  })

  it('uses only in-page anchors or the résumé for nav', () => {
    NAV.forEach((n) => expect(n.href === PROFILE.resumeHref || n.href.startsWith('#')).toBe(true))
  })

  it('maps each checklist item to a distinct sketch stage', () => {
    const stages = LOOKING_FOR.map((l) => l.sketch)
    expect(new Set(stages).size).toBe(stages.length)
  })
})
