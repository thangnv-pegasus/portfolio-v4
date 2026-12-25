import { getPublishedPosts, getTags } from '@/lib/content';
import { siteUrl } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap() {
  if (!siteUrl) return [];
  const posts = getPublishedPosts();
  return [
    '/',
    '/archive/',
    '/pensieve/',
    '/pensieve/tags/',
    ...posts.map(({ frontmatter }) => frontmatter.slug),
    ...getTags(posts).map(({ slug }) => '/pensieve/tags/' + slug + '/'),
  ].map(path => ({ url: new URL(path, siteUrl).href }));
}
