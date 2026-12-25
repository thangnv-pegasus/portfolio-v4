import Home from '@/views/home';
import { getEntries } from '@/lib/content';

export default function Page() {
  return (
    <Home
      jobs={getEntries('experience')}
      featured={getEntries('featured')}
      projects={getEntries('projects').filter(
        ({ frontmatter }) => frontmatter.showInProjects !== false,
      )}
    />
  );
}
