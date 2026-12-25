import { posix } from 'node:path';
import MarkdownIt from 'markdown-it';
import Prism from 'prismjs';
import loadLanguages from 'prismjs/components/';

loadLanguages(['bash', 'diff', 'graphql', 'jsx', 'json', 'markdown', 'typescript', 'yaml']);

const markdown = new MarkdownIt();

export function assetPath(directory, relativePath) {
  const resolved = posix.join('/content', directory, decodeURIComponent(relativePath));
  if (!resolved.startsWith('/content/')) {
    throw new Error('Content asset outside /content: ' + relativePath);
  }
  return resolved.split('/').map(encodeURIComponent).join('/');
}

markdown.renderer.rules.link_open = (tokens, index, options, env, renderer) => {
  const link = tokens[index];
  const href = link.attrGet('href');
  if (/^https?:\/\//i.test(href)) {
    link.attrSet('target', '_blank');
    link.attrSet('rel', 'nofollow noopener noreferrer');
  }
  return renderer.renderToken(tokens, index, options);
};

const renderImage = markdown.renderer.rules.image;
markdown.renderer.rules.image = (tokens, index, options, env, renderer) => {
  const image = tokens[index];
  const src = image.attrGet('src');
  if (src && !/^(?:[a-z][a-z\d+.-]*:|\/)/i.test(src)) {
    image.attrSet('src', assetPath(env.directory, src));
  }
  image.attrSet('loading', 'lazy');
  return renderImage(tokens, index, options, env, renderer);
};

markdown.renderer.rules.fence = (tokens, index) => {
  const token = tokens[index];
  const [info, title] = token.info.trim().split(':title=', 2);
  const language = /^[a-z0-9-]+$/i.test(info) ? info.toLowerCase() : 'text';
  const grammar = Prism.languages[language === 'shell' ? 'bash' : language];
  const escape = markdown.utils.escapeHtml;
  const highlighted = grammar
    ? Prism.highlight(token.content, grammar, language)
    : escape(token.content);
  const heading = title ? '<div class="code-title">' + escape(title) + '</div>' : '';
  const className = 'language-' + language;

  return (
    heading +
    '<div class="code-highlight"><pre class="' +
    className +
    '"><code class="' +
    className +
    '">' +
    highlighted +
    '</code></pre></div>\n'
  );
};

export function renderMarkdown(source, directory) {
  return markdown.render(source, { directory });
}
