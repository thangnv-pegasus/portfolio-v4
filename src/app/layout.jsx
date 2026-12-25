import Layout from '@/components/layout';
import Offline from '@/components/offline';
import StyleRegistry from '@/components/style-registry';
import { siteUrl, siteTitle, siteDescription } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: '%s | ' + siteTitle },
  description: siteDescription,
  icons: { icon: '/icon.png' },
  openGraph: {
    type: 'website',
    title: siteTitle,
    description: siteDescription,
    images: ['/og.png'],
  },
  twitter: { card: 'summary_large_image', creator: '@bchiang7', images: ['/og.png'] },
};

export const viewport = { themeColor: '#0a192f' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StyleRegistry>
          <Layout>{children}</Layout>
        </StyleRegistry>
        <Offline />
      </body>
    </html>
  );
}
