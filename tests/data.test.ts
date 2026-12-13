import { describe, expect, it } from 'vitest';
import projects from '../src/data/projects.json';
import races from '../src/data/races.json';
import recovery from '../src/data/recovery.json';
import resume from '../src/data/resume.json';
import {
  projectsSchema,
  recoverySchema,
  racesSchema,
  resumeSchema,
  siteSchema,
  strengthsSchema,
} from '../src/data/schema';
import site from '../src/data/site.json';
import strengths from '../src/data/strengths.json';

describe('data files match their schemas', () => {
  it.each([
    ['projects.json', projectsSchema, projects],
    ['races.json', racesSchema, races],
    ['recovery.json', recoverySchema, recovery],
    ['resume.json', resumeSchema, resume],
    ['site.json', siteSchema, site],
    ['strengths.json', strengthsSchema, strengths],
  ])('%s', (_name, schema, data) => {
    expect(() => schema.parse(data)).not.toThrow();
  });

  it('every project and recovery image exists in public/', () => {
    // Vite lists the files at test time; only their paths are used.
    const files = Object.keys(import.meta.glob('/public/images/**/*'));
    const entries = [...projectsSchema.parse(projects), ...recoverySchema.parse(recovery)];
    for (const { image } of entries) {
      if (image) expect(files).toContain(`/public${image.src}`);
    }
  });
});

describe('the résumé file', () => {
  it('exists in public/ when resume.json points to one', () => {
    const { pdf } = resumeSchema.parse(resume);
    const files = Object.keys(import.meta.glob('/public/*.pdf'));
    if (pdf) expect(files).toContain(`/public${pdf}`);
  });
});

describe('the schemas catch mistakes', () => {
  const [good] = projectsSchema.parse(projects);

  it.each([
    ['a misspelled key', { ...good, descriptin: 'oops' }],
    ['an unknown status', { ...good, status: 'done' }],
    ['a badly written date', { ...good, date: 'Dec 2026' }],
    ['a non-https link', { ...good, links: { demo: 'http://example.com', github: null } }],
    ['a phase without a total', { ...good, phase: 2, totalPhases: null }],
    ['a phase past the total', { ...good, phase: 4, totalPhases: 3 }],
  ])('rejects %s', (_case, project) => {
    expect(projectsSchema.safeParse([project]).success).toBe(false);
  });

  it('rejects two projects with the same id', () => {
    expect(projectsSchema.safeParse([good, good]).success).toBe(false);
  });
});
