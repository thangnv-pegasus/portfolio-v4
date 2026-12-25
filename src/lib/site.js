import { profile } from '@config';

export const siteUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : undefined;
export const siteTitle = profile.name + ' | ' + profile.role;
export const siteDescription = profile.description;

export function pageMetadata(path, title = siteTitle, description = siteDescription) {
  return {
    title,
    description,
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: {
      title,
      description,
      url: siteUrl ? path : undefined,
      type: 'website',
      locale: 'en_US',
    },
  };
}
