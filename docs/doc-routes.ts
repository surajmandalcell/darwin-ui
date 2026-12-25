export interface DocRoute {
  id: string
  title: string
  /** Used for the meta description, structured data and llms.txt. */
  description: string
  group?: string
}

export const docRoutes: Record<string, DocRoute[]> = {
  'getting-started': [
    {
      id: 'agentic-coding',
      title: 'Agentic Coding',
      description:
        'Use Darwin UI with AI coding assistants such as Claude, Cursor and GitHub Copilot: fetch current component docs through Context7 or link them in your prompt.',
    },
    {
      id: 'introduction',
      title: 'Introduction',
      description:
        'Darwin UI is a macOS-inspired React component library with glass-morphism styling, Framer Motion animations, Tailwind CSS and TypeScript types.',
    },
    {
      id: 'installation',
      title: 'Installation',
      description:
        'Install @pikoloo/darwin-ui with npm, yarn, pnpm or bun, import the precompiled stylesheet, add the overlay, alert and toast providers, and render a first component.',
    },
    {
      id: 'css-setup',
      title: 'CSS Setup',
      description:
        'Import the precompiled Darwin UI stylesheet, switch themes with the data-theme attribute and the dark class, and copy a complete ThemeProvider example.',
    },
    {
      id: 'shadcn-cli',
      title: 'ShadCN CLI',
      description:
        'Copy Darwin UI component source into your project with the shadcn CLI and the Darwin UI registry, and see when to use the npm package instead.',
    },
    {
      id: 'quick-start',
      title: 'Quick Start',
      description:
        'Build a first Darwin UI screen in React with the Window, Input and Button components, then continue to the component and theming guides.',
    },
    {
      id: 'css-isolation',
      title: 'CSS Isolation',
      description:
        'Use Darwin UI next to Tailwind CSS, Bootstrap or other CSS frameworks: cascade layers, import order, Tailwind prefixes and CSS variable overrides.',
    },
  ],
  components: [
    {
      id: 'button',
      title: 'Button', group: 'Form Controls',
      description:
        'React button with 11 variants, four sizes including icon-only, left and right icons, a loading state and an optional frosted glass hover effect.',
    },
    {
      id: 'input',
      title: 'Input', group: 'Form Controls',
      description:
        'React text input with three sizes, error and success states, left and right icons, plus built-in search and password versions.',
    },
    {
      id: 'textarea',
      title: 'Textarea', group: 'Form Controls',
      description:
        'React multi-line text input with error and success states, configurable resize behavior and optional auto-resize to fit its content.',
    },
    {
      id: 'checkbox',
      title: 'Checkbox', group: 'Form Controls',
      description:
        'React checkbox with a built-in label, an indeterminate state, a boolean onChange callback and an optional frosted glass style.',
    },
    {
      id: 'switch',
      title: 'Switch', group: 'Form Controls',
      description:
        'React toggle switch with a built-in label, a boolean onChange callback and an optional frosted glass style.',
    },
    {
      id: 'select',
      title: 'Select', group: 'Form Controls',
      description:
        'React single-select dropdown that takes an options array or option children, with optional search, placeholder text and keyboard filtering.',
    },
    {
      id: 'multi-select',
      title: 'MultiSelect', group: 'Form Controls',
      description:
        'React dropdown for choosing several options at once, with a string array value, optional tags below the field and a selected-count display.',
    },
    {
      id: 'search-input',
      title: 'SearchInput', group: 'Form Controls',
      description:
        'React search field with a leading search icon. It accepts the same sizes, states and native input props as the Darwin UI Input.',
    },
    {
      id: 'slider',
      title: 'Slider', group: 'Form Controls',
      description:
        'React range slider with min, max and step values, arrow key support, three sizes, a value label and a callback for the end of a change.',
    },
    {
      id: 'date-select',
      title: 'DateSelect', group: 'Form Controls',
      description:
        'React date picker for single and recurring events, with date and time, date only, month only and year only modes.',
    },
    {
      id: 'upload',
      title: 'Upload', group: 'Form Controls',
      description:
        'React image upload field with previews, per-file progress, a maximum file count and default, compact and inline layouts.',
    },
    {
      id: 'badge',
      title: 'Badge', group: 'Feedback',
      description:
        'React status badge with 14 variants, including success, warning, info, destructive, outline, draft, published and frosted glass.',
    },
    {
      id: 'progress',
      title: 'Progress', group: 'Feedback',
      description:
        'React linear and circular progress indicators with determinate and indeterminate modes, color variants and an optional value label.',
    },
    {
      id: 'skeleton',
      title: 'Skeleton', group: 'Feedback',
      description:
        'React loading placeholder with a pulse animation. Set its size and shape with class names and switch on frosted glass if needed.',
    },
    {
      id: 'dialog',
      title: 'Dialog', group: 'Overlays',
      description:
        'Composable React dialog with trigger, header, title, description, body, footer and close parts, five sizes and focus locked inside while open.',
    },
    {
      id: 'modal',
      title: 'Modal', group: 'Overlays',
      description:
        'React modal with a title, controlled open state, four sizes, focus locked inside while open and an optional frosted glass style.',
    },
    {
      id: 'popover',
      title: 'Popover', group: 'Overlays',
      description:
        'React popover that opens on click, renders in a portal, can sit on any side of its trigger and shifts to stay inside the viewport.',
    },
    {
      id: 'tooltip',
      title: 'Tooltip', group: 'Overlays',
      description:
        'React tooltip that opens on hover, with a configurable delay, four sides, three alignments and an optional frosted glass style.',
    },
    {
      id: 'dropdown-menu',
      title: 'DropdownMenu', group: 'Overlays',
      description:
        'React dropdown menu with items, checkbox items, labels, separators and keyboard shortcut hints, plus side and alignment options.',
    },
    {
      id: 'context-menu',
      title: 'ContextMenu', group: 'Overlays',
      description:
        'React right-click menu with destructive and disabled items, checkbox items, separators and shortcut hints, built from parts or an items array.',
    },
    {
      id: 'table',
      title: 'Table', group: 'Data Display',
      description:
        'React table parts for headers, rows and cells, with helpers for empty and loading rows and an optional frosted glass header.',
    },
    {
      id: 'card',
      title: 'Card', group: 'Data Display',
      description:
        'Composable React card with header, title, description, action, content and footer parts and an optional frosted glass style.',
    },
    {
      id: 'avatar',
      title: 'Avatar', group: 'Data Display',
      description:
        'React avatar with five sizes, a text fallback when there is no image, and a group that stacks avatars up to a set maximum.',
    },
    {
      id: 'image',
      title: 'Image', group: 'Data Display',
      description:
        'React image component with six corner radius options and an optional click-to-enlarge lightbox.',
    },
    {
      id: 'charts',
      title: 'Charts', group: 'Data Display',
      description:
        'React area, bar, line, pie, donut and stacked bar charts built on Recharts, with optional grid and legend.',
    },
    {
      id: 'tabs',
      title: 'Tabs', group: 'Navigation',
      description:
        'Controlled React tabs with list, trigger and content parts, optional icons, disabled tabs and a frosted glass tab list.',
    },
    {
      id: 'accordion',
      title: 'Accordion', group: 'Navigation',
      description:
        'React accordion for collapsible sections, with single or multiple open items, default open items and an optional frosted glass style.',
    },
    {
      id: 'sidebar',
      title: 'Sidebar', group: 'Navigation',
      description:
        'React navigation sidebar with icons, an active item, a logout action and a collapsible mode that can be controlled or uncontrolled.',
    },
    {
      id: 'window',
      title: 'Window', group: 'Layout',
      description:
        'macOS-style React window frame with a title bar, a red close control, an entrance animation and an optional frosted glass style.',
    },
    {
      id: 'reveal',
      title: 'Reveal', group: 'Effects',
      description:
        'React wrapper that animates content as it scrolls into view with clip, fade, slide, scale or blur effects, a direction and a delay.',
    },
    {
      id: 'backgrounds',
      title: 'Backgrounds', group: 'Effects',
      description:
        'Animated background recipes for React built with Framer Motion and Tailwind CSS, including the gradient orbs used on the Darwin UI home page.',
    },
    {
      id: 'hover-effects',
      title: 'Hover Effects', group: 'Effects',
      description:
        'Copyable card hover effects for React with Framer Motion and Tailwind CSS: gradient reveal, lift, scale and glow.',
    },
    {
      id: 'contact-form',
      title: 'ContactForm', group: 'Specialized',
      description:
        'Compact React contact form with name and email fields and submitting, success and error states. Its submit handler is a stub that sends nothing.',
    },
    {
      id: 'md-editor',
      title: 'MdEditor', group: 'Specialized',
      description:
        'React Markdown editor built on @uiw/react-md-editor, with GitHub Flavored Markdown preview and an image insert command.',
    },
    {
      id: 'close-button',
      title: 'CloseButton', group: 'Specialized',
      description:
        'Round red close control in the style of the macOS window button. It renders as a button or, when given an href, as a link.',
    },
  ],
  theming: [
    {
      id: 'colors',
      title: 'Colors',
      description:
        'The Darwin UI color palette and how accent, semantic and surface colors are applied through CSS variables and component variants.',
    },
    {
      id: 'dark-mode',
      title: 'Dark Mode',
      description:
        'How dark, light and system themes work in Darwin UI, with theme toggle examples and saving the chosen theme in localStorage.',
    },
    {
      id: 'customization',
      title: 'Customization',
      description:
        'Match Darwin UI to your brand with CSS variable overrides, the className prop and Tailwind CSS configuration.',
    },
  ],
}
