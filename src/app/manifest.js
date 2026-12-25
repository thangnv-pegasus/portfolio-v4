import { profile } from '@config';

export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: profile.name + ' - ' + profile.role,
    short_name: profile.name,
    start_url: '/',
    display: 'minimal-ui',
    background_color: '#020c1b',
    theme_color: '#0a192f',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
