import { version } from '../package.json'
import { docRoutes } from './doc-routes'

/**
 * Single source for every public URL and its head tags. The prerender step
 * writes these into the HTML files and sitemap.xml, and the client keeps the
 * head in step during in-app navigation.
 */

export const SITE_URL = 'https://darwin-ui.mandalsuraj.com'
const REPO_URL = 'https://github.com/surajmandalcell/darwin-ui'
const NPM_URL = 'https://www.npmjs.com/package/@pikoloo/darwin-ui'
const AUTHOR_URL = 'https://github.com/surajmandalcell'
const OG_IMAGE = `${SITE_URL}/og-image.jpg`
const OG_IMAGE_ALT = 'Darwin UI home page with button, badge, switch, slider and progress components'

const SITE_DESCRIPTION =
  'Darwin UI is a free, open source React component library inspired by macOS, with glass-morphism styling, spring animations, light and dark themes and TypeScript.'

const sectionTitles: Record<string, string> = {
  'getting-started': 'Getting Started',
  components: 'Components',
  theming: 'Theming',
}

interface PageMeta {
  /** Path with a trailing slash, which is the URL GitHub Pages serves with 200. */
  path: string
  /** Differs from `path` only when the page shows the same content as another one. */
  canonicalPath: string
  title: string
  description: string
  kind: 'home' | 'article' | 'page'
  /** Short name for headings and breadcrumbs. */
  name: string
}

function page(meta: Omit<PageMeta, 'canonicalPath'>): PageMeta {
  return { ...meta, canonicalPath: meta.path }
}

const docPages = Object.entries(docRoutes).flatMap(([section, routes]) =>
  routes.map((route) =>
    page({
      path: `/docs/${section}/${route.id}/`,
      title:
        section === 'components'
          ? `${route.title} - React Component | Darwin UI`
          : `${route.title} - ${sectionTitles[section]} | Darwin UI`,
      description: route.description,
      kind: 'article',
      name: route.title,
    }),
  ),
)

export const pages: PageMeta[] = [
  page({
    path: '/',
    title: 'Darwin UI - macOS-inspired React Component Library',
    description: SITE_DESCRIPTION,
    kind: 'home',
    name: 'Darwin UI',
  }),
  // /docs opens the first guide, so it points search engines at that guide.
  { ...docPages[0], path: '/docs/' },
  ...docPages,
  page({
    path: '/changelog/',
    title: 'Changelog | Darwin UI',
    description:
      'Release notes for Darwin UI: components added, changes, fixes and breaking changes in each version of the React component library.',
    kind: 'page',
    name: 'Changelog',
  }),
  page({
    path: '/desktop/',
    title: 'Interactive macOS-style Desktop Demo | Darwin UI',
    description:
      'Try Darwin UI in a macOS-style desktop in the browser, with a menu bar, a dock and windows you can move, resize and minimize.',
    kind: 'page',
    name: 'Desktop Demo',
  }),
]

export function findPage(pathname: string): PageMeta | undefined {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`
  return pages.find((candidate) => candidate.path === path)
}

function structuredData(meta: PageMeta) {
  const url = SITE_URL + meta.canonicalPath
  const author = { '@type': 'Person', name: 'Suraj Mandal', url: AUTHOR_URL }
  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: 'Darwin UI',
    url: `${SITE_URL}/`,
    description: SITE_DESCRIPTION,
    inLanguage: 'en',
  }
  const software = {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#software`,
    name: 'Darwin UI',
    alternateName: '@pikoloo/darwin-ui',
    description: SITE_DESCRIPTION,
    url: `${SITE_URL}/`,
    image: OG_IMAGE,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Any',
    softwareVersion: version,
    softwareRequirements: 'React 19',
    license: `${REPO_URL}/blob/main/LICENSE`,
    downloadUrl: NPM_URL,
    releaseNotes: `${SITE_URL}/changelog/`,
    sameAs: [REPO_URL, NPM_URL],
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author,
  }

  const graph: object[] = [website, software]
  if (meta.kind !== 'home') {
    const crumbs = [
      { name: 'Darwin UI', url: `${SITE_URL}/` },
      ...(meta.kind === 'article' ? [{ name: 'Docs', url: `${SITE_URL}/docs/` }] : []),
      { name: meta.name, url },
    ]
    graph.push(
      {
        '@type': meta.kind === 'article' ? 'TechArticle' : 'WebPage',
        '@id': `${url}#page`,
        ...(meta.kind === 'article'
          ? { headline: meta.title, author, mainEntityOfPage: url }
          : { name: meta.title }),
        description: meta.description,
        url,
        image: OG_IMAGE,
        inLanguage: 'en',
        isPartOf: { '@id': website['@id'] },
        about: { '@id': software['@id'] },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: crumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: crumb.url,
        })),
      },
    )
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

export interface HeadTag {
  tag: 'meta' | 'link' | 'script'
  /** Attributes that identify the tag in the document. */
  key: Record<string, string>
  /** The attribute that carries the value, or `text` for the element body. */
  valueIn: 'content' | 'href' | 'text'
  value: string
}

/** Head tags for a page. Unknown paths get a noindex page without a canonical. */
export function headFor(pathname: string): { title: string; tags: HeadTag[] } {
  const meta = findPage(pathname)
  const named = (name: string, value: string): HeadTag => ({
    tag: 'meta', key: { name }, valueIn: 'content', value,
  })
  const property = (name: string, value: string): HeadTag => ({
    tag: 'meta', key: { property: name }, valueIn: 'content', value,
  })

  if (!meta) {
    return { title: 'Page not found | Darwin UI', tags: [named('robots', 'noindex')] }
  }

  const url = SITE_URL + meta.canonicalPath
  return {
    title: meta.title,
    tags: [
      named('description', meta.description),
      named('robots', 'index, follow'),
      { tag: 'link', key: { rel: 'canonical' }, valueIn: 'href', value: url },
      property('og:site_name', 'Darwin UI'),
      property('og:type', meta.kind === 'article' ? 'article' : 'website'),
      property('og:title', meta.title),
      property('og:description', meta.description),
      property('og:url', url),
      property('og:image', OG_IMAGE),
      property('og:image:type', 'image/jpeg'),
      property('og:image:width', '1200'),
      property('og:image:height', '630'),
      property('og:image:alt', OG_IMAGE_ALT),
      named('twitter:card', 'summary_large_image'),
      named('twitter:title', meta.title),
      named('twitter:description', meta.description),
      named('twitter:image', OG_IMAGE),
      named('twitter:image:alt', OG_IMAGE_ALT),
      {
        tag: 'script',
        key: { type: 'application/ld+json' },
        valueIn: 'text',
        value: JSON.stringify(structuredData(meta)).replace(/</g, '\\u003c'),
      },
    ],
  }
}
