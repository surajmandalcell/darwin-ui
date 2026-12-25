/**
 * llms.txt Generator for Darwin UI Documentation
 *
 * Writes public/llms.txt (summary and links) and public/llms-full.txt (adds
 * import and usage code) following https://llmstxt.org/. Pages, descriptions
 * and code come from the docs source, so the files match the site.
 *
 * Run with: npm run llms
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { docRoutes, type DocRoute } from '../doc-routes';
import { SITE_URL } from '../site-meta';
import { componentCodeExamples } from '../src/components/desktop/apps/DeveloperApp/code-examples';

const REPO_URL = 'https://github.com/surajmandalcell/darwin-ui';
const NPM_URL = 'https://www.npmjs.com/package/@pikoloo/darwin-ui';

const docUrl = (section: string, id: string) => `${SITE_URL}/docs/${section}/${id}/`;
const code = (language: string, source: string) => `\`\`\`${language}\n${source}\n\`\`\``;

const componentGroups = new Map<string, DocRoute[]>();
for (const route of docRoutes.components) {
  const group = route.group ?? 'Other';
  componentGroups.set(group, [...(componentGroups.get(group) ?? []), route]);
}

const summary = `> Darwin UI is a free, open source (MIT) React component library inspired by macOS. It provides TypeScript components with glass-morphism styling, Framer Motion animations and dark (default) and light themes, published on npm as \`@pikoloo/darwin-ui\`.`;

const install = `## Install and use

Requires React 19 (\`react\` and \`react-dom\` are peer dependencies).

${code('bash', 'npm install @pikoloo/darwin-ui')}

Import the stylesheet once in the app entry point, then import components. The stylesheet is precompiled since v2.1, so no Tailwind \`@source\` directive is needed.

${code(
  'tsx',
  `import '@pikoloo/darwin-ui/styles.css';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@pikoloo/darwin-ui';

export function App() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Welcome to Darwin UI</CardTitle>
      </CardHeader>
      <CardContent>
        <Button variant="primary">Get Started</Button>
      </CardContent>
    </Card>
  );
}`,
)}

Wrap the app in \`OverlayProvider\` to use \`Dialog\`, \`Modal\` or \`Image\`. \`MdEditor\` also needs \`AlertProvider\` inside it.

To copy a component's source into a project instead, use the shadcn CLI with the registry:

${code('bash', `npx shadcn@latest add ${SITE_URL}/registry/button.json`)}

The registry index is ${SITE_URL}/registry/index.json.`;

const themes = `Dark is the default theme. To switch, set both the attribute and the class on the root element:

${code(
  'js',
  `document.documentElement.setAttribute('data-theme', theme); // 'light' or 'dark'
document.documentElement.classList.toggle('dark', theme === 'dark');`,
)}`;

const alertsAndToasts = `## Alerts and toasts

\`useAlert\` needs \`AlertProvider\` inside \`OverlayProvider\`, and \`useToast\` needs \`ToastProvider\`. \`Alert\` renders an inline message and needs no provider.

${code(
  'tsx',
  `import { Alert, AlertProvider, Button, OverlayProvider, ToastProvider, useAlert, useToast } from '@pikoloo/darwin-ui';

function Actions() {
  const { showAlert } = useAlert();
  const { showToast } = useToast();

  return (
    <>
      <Alert variant="info" title="Heads up" description="Changes are saved automatically." />
      <Button onClick={() => showToast('Saved', { type: 'success' })}>Save</Button>
      <Button onClick={() => showAlert({ title: 'Error', message: 'Could not save.', type: 'error' })}>
        Show alert
      </Button>
    </>
  );
}

export function App() {
  return (
    <OverlayProvider>
      <AlertProvider>
        <ToastProvider>
          <Actions />
        </ToastProvider>
      </AlertProvider>
    </OverlayProvider>
  );
}`,
)}`;

const hooksAndUtilities = `## Hooks and utilities

- \`useMediaQuery(query)\`: returns true while the media query matches
- \`useIsMobile()\`: returns true at viewport widths up to 768px
- \`useEscapeKey(callback, enabled?)\`: calls the callback when Escape is pressed
- \`useContactForm({ initialValues })\`: form state for the contact form; its submit handler is a stub that sends nothing
- \`cn(...classes)\`: merges class names with clsx and tailwind-merge
- \`configureAnimations(config)\`: turns animations off or changes durations, springs and disabled types for the whole app`;

const animations = `## Animation settings

${code(
  'tsx',
  `import { ANIMATION_CONFIG, configureAnimations } from '@pikoloo/darwin-ui';

// Turn all configurable animations off
configureAnimations({ enabled: false });

// Change some durations, in seconds
configureAnimations({
  durations: { ...ANIMATION_CONFIG.durations, fast: 0.05, normal: 0.1 },
});`,
)}`;

const links = `## Links

- [GitHub](${REPO_URL}): source code and issues
- [npm](${NPM_URL}): published package
- [Changelog](${SITE_URL}/changelog/): release notes
- [Desktop demo](${SITE_URL}/desktop/): the components in a macOS-style desktop`;

function linkList(section: string, routes: DocRoute[]): string {
  return routes
    .map(({ id, title, description }) => `- [${title}](${docUrl(section, id)}): ${description}`)
    .join('\n');
}

function llmsTxt(): string {
  return [
    '# Darwin UI',
    summary,
    install,
    `## Getting started\n\n${linkList('getting-started', docRoutes['getting-started'])}`,
    '## Components',
    ...[...componentGroups].map(([group, routes]) => `### ${group}\n\n${linkList('components', routes)}`),
    `## Theming\n\n${themes}\n\n${linkList('theming', docRoutes.theming)}`,
    hooksAndUtilities,
    links,
    `## Optional\n\n- [llms-full.txt](${SITE_URL}/llms-full.txt): this summary plus import and usage code for every documented component`,
  ].join('\n\n') + '\n';
}

function llmsFullTxt(): string {
  const components = docRoutes.components.map(({ id, title, description }) => {
    const example = componentCodeExamples[id];
    return [
      `### ${title}`,
      description,
      `Docs: ${docUrl('components', id)}`,
      ...(example ? [code('tsx', `${example.importCode}\n\n${example.usageCode}`)] : []),
    ].join('\n\n');
  });

  return [
    '# Darwin UI: full reference',
    summary,
    install,
    `## Themes\n\n${themes}`,
    '## Components\n\nMany components also accept a boolean `glass` prop for a frosted glass style.',
    ...components,
    alertsAndToasts,
    animations,
    hooksAndUtilities,
    links,
  ].join('\n\n') + '\n';
}

const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public');
for (const [name, content] of [['llms.txt', llmsTxt()], ['llms-full.txt', llmsFullTxt()]]) {
  fs.writeFileSync(path.join(publicDir, name), content);
  console.log(`Generated ${name} (${content.length} characters)`);
}
