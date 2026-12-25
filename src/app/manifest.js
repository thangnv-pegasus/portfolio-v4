export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: 'Brittany Chiang',
    short_name: 'Brittany Chiang',
    start_url: '/',
    display: 'minimal-ui',
    background_color: '#020c1b',
    theme_color: '#0a192f',
    icons: [{ src: '/icon.png', sizes: 'any', type: 'image/png' }],
  };
}
