// The one place the page gets its data from. Parsing here means bad data stops the build.
import projectsJson from './projects.json';
import racesJson from './races.json';
import resumeJson from './resume.json';
import { projectsSchema, racesSchema, resumeSchema, siteSchema } from './schema';
import siteJson from './site.json';

export const projects = projectsSchema.parse(projectsJson);
export const races = racesSchema.parse(racesJson);
export const resume = resumeSchema.parse(resumeJson);
export const site = siteSchema.parse(siteJson);
