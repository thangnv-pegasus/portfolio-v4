import { css } from 'styled-components';

const families = [
  {
    name: 'Calibre',
    folder: 'Calibre',
    weights: { 400: 'Regular', 500: 'Medium', 600: 'Semibold' },
  },
  { name: 'SF Mono', folder: 'SFMono', weights: { 400: 'Regular', 600: 'Semibold' } },
];

const Fonts = css`
  ${families.flatMap(({ name, folder, weights }) =>
    Object.entries(weights).flatMap(([weight, label]) =>
      ['normal', 'italic'].map(
        style => css`
          @font-face {
            font-family: '${name}';
            src: url('/fonts/${folder}/${folder}-${label}${style === 'italic' ? 'Italic' : ''}.woff2')
              format('woff2');
            font-weight: ${weight};
            font-style: ${style};
            font-display: swap;
          }
        `,
      ),
    ),
  )}
`;

export default Fonts;
