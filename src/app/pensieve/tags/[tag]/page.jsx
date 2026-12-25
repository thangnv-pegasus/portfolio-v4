import { notFound } from 'next/navigation';
import Tag from '@/views/tag';
import { getEntries, getPublishedPosts, getTags } from '@/lib/content';
import { pageMetadata } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return getTags(getEntries('posts')).map(({ slug }) => ({ tag: slug }));
}

async function resolveTag(params) {
  const { tag } = await params;
  const match = getTags(getEntries('posts')).find(({ slug }) => slug === tag);
  if (!match) notFound();
  return match;
}

export async function generateMetadata({ params }) {
  const { slug, name } = await resolveTag(params);
  const visible = getTags(getPublishedPosts()).some(tag => tag.slug === slug);
  return {
    ...pageMetadata('/pensieve/tags/' + slug + '/', 'Tagged: #' + name),
    ...(!visible && { robots: { index: false } }),
  };
}

export default async function Page({ params }) {
  const { name } = await resolveTag(params);
  const posts = getPublishedPosts()
    .filter(({ frontmatter }) => frontmatter.tags.includes(name))
    .map(({ frontmatter }) => ({ frontmatter }));
  return <Tag tag={name} posts={posts} />;
}
