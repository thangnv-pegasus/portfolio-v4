import Pensieve from '@/views/pensieve';
import { getPublishedPosts } from '@/lib/content';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/pensieve/', 'Pensieve');

export default function Page() {
  return <Pensieve posts={getPublishedPosts().map(({ frontmatter }) => ({ frontmatter }))} />;
}
