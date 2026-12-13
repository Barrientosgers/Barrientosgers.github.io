// The one place the page gets its data from. Parsing here means bad data stops the build.
import projectsJson from './projects.json';
import racesJson from './races.json';
import recoveryJson from './recovery.json';
import resumeJson from './resume.json';
import {
  projectsSchema,
  recoverySchema,
  racesSchema,
  resumeSchema,
  siteSchema,
  strengthsSchema,
} from './schema';
import siteJson from './site.json';
import strengthsJson from './strengths.json';

export const projects = projectsSchema.parse(projectsJson);
export const races = racesSchema.parse(racesJson);
export const resume = resumeSchema.parse(resumeJson);
export const site = siteSchema.parse(siteJson);
export const recovery = recoverySchema.parse(recoveryJson);
export const strengths = strengthsSchema.parse(strengthsJson);

const monthName = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "2026-11" becomes "Nov 2026". A placeholder like "[DATE]" is shown as it is. */
export function formatMonth(date: string): string {
  return date.startsWith('[') ? date : monthName.format(new Date(`${date}-01`));
}

/** A fact still to be filled in, such as "[DATES]". The page hides these. */
export function isPlaceholder(value: string): boolean {
  return value.startsWith('[');
}
