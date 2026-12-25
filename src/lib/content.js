import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { cache } from 'react';
import matter from 'gray-matter';
import { imageSize } from 'image-size';
import kebabCase from 'lodash.kebabcase';
import { renderMarkdown, assetPath } from './markdown';

const contentRoot = path.join(process.cwd(), 'content');

function* markdownFiles(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name),
  )) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      yield* markdownFiles(filename);
    } else if (entry.name.endsWith('.md')) {
      yield filename;
    }
  }
}

export const getEntries = cache(group => {
  const entries = Array.from(markdownFiles(path.join(contentRoot, group)), filename => {
    const { data, content } = matter(readFileSync(filename, 'utf8'));
    const directory = path.relative(contentRoot, path.dirname(filename)).split(path.sep).join('/');
    const frontmatter = {
      ...data,
      date: data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date),
    };

    if (data.cover) {
      const src = assetPath(directory, data.cover);
      const { width, height } = imageSize(
        readFileSync(path.join(process.cwd(), 'public', decodeURIComponent(src))),
      );
      frontmatter.cover = { src, width, height };
    }
    if (group === 'posts') {
      if (!/^\/pensieve\/[a-z0-9-]+\/?$/.test(data.slug || '')) {
        throw new Error('Expected a /pensieve/<slug> URL in ' + filename);
      }
      frontmatter.slug = data.slug.replace(/\/?$/, '/');
      frontmatter.tags = data.tags || [];
    }

    return { frontmatter, html: renderMarkdown(content, directory) };
  });

  return entries.sort((a, b) => {
    const order = a.frontmatter.date.localeCompare(b.frontmatter.date, 'en', { numeric: true });
    return group === 'featured' ? order : -order;
  });
});

export function getPublishedPosts() {
  return getEntries('posts').filter(({ frontmatter }) => !frontmatter.draft);
}

export function getPostSlug({ frontmatter }) {
  return frontmatter.slug.split('/')[2];
}

export function getTags(posts) {
  const counts = new Map();
  for (const { frontmatter } of posts) {
    for (const name of new Set(frontmatter.tags)) {
      counts.set(name, (counts.get(name) || 0) + 1);
    }
  }
  return [...counts]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, count]) => ({
      name,
      slug: kebabCase(name),
      count,
    }));
}
