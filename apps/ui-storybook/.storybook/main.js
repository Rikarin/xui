import tailwindcss from '@tailwindcss/vite';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import tsconfigPaths from 'vite-tsconfig-paths';

const config = {
  stories: ['../**/*.@(mdx|stories.@(js|jsx|ts|tsx))'],
  addons: [
    // Supplies parameters.docs.renderer, which the `autodocs` tag below needs.
    getAbsolutePath('@storybook/addon-docs'),
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('@storybook/addon-themes'),
    getAbsolutePath('@chromatic-com/storybook'),
    getAbsolutePath('@storybook/addon-vitest'),
    getAbsolutePath('@storybook/addon-mcp')
  ],
  framework: {
    name: getAbsolutePath('@storybook/angular-vite')
  },
  staticDirs: ['../public'],
  docs: {},

  // Storybook 10 builds Angular through Vite, so Tailwind is wired via the Vite
  // plugin instead of the postcss-loader the webpack builder used, and the
  // workspace `@xui/*` tsconfig paths need resolving explicitly.
  viteFinal: async config => {
    config.plugins = [
      ...(config.plugins ?? []),
      tailwindcss(),
      tsconfigPaths({ projects: [fileURLToPath(import.meta.resolve('../../../tsconfig.base.json'))] })
    ];
    return config;
  },
  // Sorted by hand rather than with `order` + `method`, because the two built-in choices are
  // both wrong here: `alphabetical` sorts a component's own stories too, so `Colors` would open
  // before `Default`, while leaving it off falls back to file-discovery order, which lists
  // "Button group" before "Button". This keeps groups in build order, components alphabetical
  // within a group, and every component's stories in the order they were written.
  // The index builder serialises this function and evaluates it on its own, so it cannot close
  // over anything in this module - the group list has to live inside it.
  storySorts: [
    (a, b) => {
      const groups = [
        'Foundations',
        'Actions',
        'Forms',
        'Date & time',
        'Data display',
        'Navigation',
        'Overlays',
        'Feedback',
        'Layout',
        'Visualisation'
      ];

      if (a.title === b.title) {
        return 0;
      }

      const groupOf = title => {
        const index = groups.indexOf(title.split('/')[0]);

        // An unlisted group sorts after the known ones instead of silently jumping to the top.
        return index === -1 ? groups.length : index;
      };

      // The introduction is the one page that should not be alphabetised into the middle.
      const rank = title => (title.endsWith('/Introduction') ? 0 : 1);

      return (
        groupOf(a.title) - groupOf(b.title) ||
        rank(a.title) - rank(b.title) ||
        a.title.localeCompare(b.title, undefined, { numeric: true })
      );
    }
  ]
};

export default config;

function getAbsolutePath(value) {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
