import Archive from '@/views/archive';
import { getEntries } from '@/lib/content';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/archive/', 'Archive');

export default function Page() {
  const projects = getEntries('projects').map(({ frontmatter }) => ({ frontmatter }));
  return <Archive projects={projects} />;
}
