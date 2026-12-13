// The shape of every data file, described once. The TypeScript types are derived from these
// schemas, so the two cannot drift apart. Strict objects reject misspelled keys.
import { z } from 'astro/zod';

const text = z.string().trim().min(1);

/** A fact we don't have yet, written in capitals inside brackets: "[DATES]". */
const placeholder = z.string().regex(/^\[[A-Z0-9 ]+\]$/, 'Expected a placeholder like [DATES]');

const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Expected a month like 2026-11');
const webUrl = z.url({ protocol: /^https$/ });

export const projectSchema = z
  .strictObject({
    id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Use lowercase words joined by hyphens'),
    name: text,
    status: z.enum(['shipped', 'in-progress', 'planned']),
    date: month.or(placeholder),
    description: text,
    hardestPart: text,
    tech: z.array(text),
    links: z.strictObject({ demo: webUrl.nullable(), github: webUrl.nullable() }),
    /** Path under public/, or null until there is a real screenshot. */
    image: z.strictObject({ src: z.string().startsWith('/images/'), alt: text }).nullable(),
    phase: z.int().min(0).nullable(),
    totalPhases: z.int().min(1).nullable(),
    featured: z.boolean(),
    category: text,
  })
  .refine((p) => (p.phase === null) === (p.totalPhases === null), {
    message: 'Set both phase and totalPhases, or neither',
    path: ['phase'],
  })
  .refine((p) => p.phase === null || p.totalPhases === null || p.phase <= p.totalPhases, {
    message: 'phase cannot be larger than totalPhases',
    path: ['phase'],
  });

export const projectsSchema = z
  .array(projectSchema)
  .refine((list) => new Set(list.map((p) => p.id)).size === list.length, {
    message: 'Every project needs a unique id',
  });

export const racesSchema = z.array(
  z.strictObject({
    name: text,
    status: z.enum(['finished', 'training', 'certified']),
    details: text,
    /** Leave it out when unknown, so the page never shows an empty date. */
    date: month.optional(),
  }),
);

export const resumeSchema = z.strictObject({
  experience: z.array(
    z.strictObject({ title: text, organization: text.nullable(), dates: text, result: text }),
  ),
  education: z.array(z.strictObject({ program: text, school: text })),
  skills: z.strictObject({
    languages: z.array(text).min(1),
    ai: z.array(text).min(1),
    security: z.array(text).min(1),
    cloud: z.array(text).min(1),
    spoken: z.array(text).min(1),
  }),
  openTo: z.strictObject({ roles: z.array(text).min(1), locations: z.array(text).min(1) }),
  /** Path to a résumé under public/. Leave it out and no download button is shown. */
  pdf: z
    .string()
    .regex(/^\/.+\.pdf$/)
    .optional(),
});

export const siteSchema = z.strictObject({
  name: text,
  tagline: text,
  role: text,
  location: text,
  intro: text,
  terminal: z.array(z.strictObject({ command: text, output: text })).min(1),
  links: z.strictObject({
    email: z.email().or(placeholder),
    linkedin: webUrl.or(placeholder),
    github: webUrl,
  }),
});

export const strengthsSchema = z.array(
  z.strictObject({
    title: text,
    proof: text,
    /** Where a visitor can check the claim. */
    links: z.array(z.strictObject({ label: text, url: webUrl })).min(1),
  }),
);

export const recoverySchema = z.array(
  z.strictObject({
    title: text,
    text,
    /** Gives the card a full row and larger words. */
    featured: z.boolean().optional(),
    /** Path under public/, or null for a text-only card. */
    image: z.strictObject({ src: z.string().startsWith('/images/'), alt: text }).nullable(),
  }),
);

export type Project = z.infer<typeof projectSchema>;
export type Race = z.infer<typeof racesSchema>[number];
export type Resume = z.infer<typeof resumeSchema>;
export type Site = z.infer<typeof siteSchema>;
export type Strength = z.infer<typeof strengthsSchema>[number];
