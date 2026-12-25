import { notFound } from 'next/navigation';
import Post from '@/views/post';
import { getEntries, getPostSlug } from '@/lib/content';
import { pageMetadata } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return getEntries('posts').map(post => ({ slug: getPostSlug(post) }));
}

async function resolvePost(params) {
  const { slug } = await params;
  const post = getEntries('posts').find(entry => getPostSlug(entry) === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }) {
  const { frontmatter } = await resolvePost(params);
  const { slug, title, description, draft } = frontmatter;
  return { ...pageMetadata(slug, title, description), ...(draft && { robots: { index: false } }) };
}

export default async function Page({ params }) {
  return <Post post={await resolvePost(params)} />;
}
