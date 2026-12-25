export const siteUrl = new URL(process.env.SITE_URL || 'https://brittanychiang.com').origin;
export const siteTitle = 'Brittany Chiang';
export const siteDescription =
  'Brittany Chiang is a software engineer who specializes in building (and occasionally designing) exceptional digital experiences.';

export function pageMetadata(path, title = siteTitle, description = siteDescription) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: 'website', images: ['/og.png'] },
    twitter: {
      card: 'summary_large_image',
      creator: '@bchiang7',
      title,
      description,
      images: ['/og.png'],
    },
  };
}
