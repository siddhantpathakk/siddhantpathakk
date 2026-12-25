/** Every project as a "file", in the order the index and previous/next links use. */
import { projects, researchSlugs } from './projects';
import { workProjects } from './work';

export type FileGroup = 'work' | 'research' | 'side';

const entry = (group: FileGroup, { slug, title }: { slug: string; title: string }) => ({
  group,
  slug,
  title,
  path: `${group}/${slug}`,
  href: `/projects/${slug}/`,
});

export const projectFiles = [
  ...workProjects.map((p) => entry('work', p)),
  ...researchSlugs.map((slug) => entry('research', projects.find((p) => p.slug === slug)!)),
  ...projects.filter((p) => !researchSlugs.includes(p.slug)).map((p) => entry('side', p)),
];
