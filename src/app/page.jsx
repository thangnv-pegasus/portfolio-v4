import Home from '@/views/home';
import { getEntries } from '@/lib/content';
import { pageMetadata } from '@/lib/site';

export const metadata = { ...pageMetadata('/'), title: { absolute: 'Brittany Chiang' } };

export default function Page() {
  return (
    <Home
      jobs={getEntries('jobs')}
      featured={getEntries('featured')}
      projects={getEntries('projects').filter(
        ({ frontmatter }) => frontmatter.showInProjects !== false,
      )}
    />
  );
}
