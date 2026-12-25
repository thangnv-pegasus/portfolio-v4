import Tags from '@/views/tags';
import { getPublishedPosts, getTags } from '@/lib/content';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('/pensieve/tags/', 'Tags');

export default function Page() {
  return <Tags tags={getTags(getPublishedPosts())} />;
}
