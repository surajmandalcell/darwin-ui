import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { SITE_URL, headFor, pages } from '../site-meta';
import App from './App';
import { AnimationSpeedProvider } from './contexts/animation-speed-context';

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function renderHead(path: string): string {
  const { title, tags } = headFor(path);
  const attributes = (values: Record<string, string>) =>
    Object.entries(values).map(([name, value]) => ` ${name}="${escapeHtml(value)}"`).join('');

  return [
    `<title>${escapeHtml(title)}</title>`,
    ...tags.map(({ tag, key, valueIn, value }) =>
      valueIn === 'text'
        ? `<${tag} data-route-head${attributes(key)}>${value}</${tag}>`
        : `<${tag} data-route-head${attributes({ ...key, [valueIn]: value })} />`,
    ),
  ].join('\n    ');
}

/** Every page as `{ path, head, body }`, ready to insert into index.html. */
export function renderPages() {
  return pages.map(({ path }) => ({
    path,
    head: renderHead(path),
    body: renderToString(
      <StaticRouter location={path}>
        <AnimationSpeedProvider>
          <App />
        </AnimationSpeedProvider>
      </StaticRouter>,
    ),
  }));
}

export function renderSitemap(): string {
  const urls = pages
    .filter(({ path, canonicalPath }) => path === canonicalPath)
    .map(({ path }) => `  <url><loc>${SITE_URL}${path}</loc></url>`);
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}
