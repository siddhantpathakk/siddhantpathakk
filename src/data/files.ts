/** Every project as a "file", in the order the index and previous/next links use. */
import { projects, researchSlugs } from './projects';
import { workProjects } from './work';

/** One folder per employer, then research and side projects. */
export const companies = [...new Set(workProjects.map((p) => p.company))];
export const folders = [...companies, 'research', 'side'];

const entry = (group: string, { slug, title }: { slug: string; title: string }) => ({
  group,
  slug,
  title,
  path: `${group}/${slug}`,
  href: `/projects/${slug}/`,
});

export const projectFiles = [
  ...workProjects.map((p) => entry(p.company, p)),
  ...researchSlugs.map((slug) => entry('research', projects.find((p) => p.slug === slug)!)),
  ...projects.filter((p) => !researchSlugs.includes(p.slug)).map((p) => entry('side', p)),
];
