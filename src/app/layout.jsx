import Layout from '@/components/layout';
import Offline from '@/components/offline';
import StyleRegistry from '@/components/style-registry';
import { pageMetadata, siteUrl } from '@/lib/site';
import { navLinks, resumeLabel } from '@config';

export const metadata = {
  ...pageMetadata('/'),
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  icons: { icon: '/icon.svg' },
};

export const viewport = { themeColor: '#0a192f' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StyleRegistry>
          <Layout navLinks={navLinks} resumeLabel={resumeLabel}>
            {children}
          </Layout>
        </StyleRegistry>
        <Offline />
      </body>
    </html>
  );
}
