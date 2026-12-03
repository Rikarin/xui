import { withThemeByClassName } from '@storybook/addon-themes';
// Imported here rather than via the executor's `styles` option: the Vite builder
// injects that option as a workspace-relative path Rollup cannot resolve.
import './tailwind.css';

// Components read the layout direction through `@angular/cdk/bidi`, which walks
// up to the nearest `dir` attribute — so setting it on <html> is enough to put
// every story into RTL without touching the stories themselves.
const withDirection = (story, context) => {
  document.documentElement.dir = context.globals.direction ?? 'ltr';
  return story();
};

// The skin is opt-in through `data-skin`, so toggling it is a matter of setting that attribute on
// the root — the same thing a consuming app does in its index.html.
const withSkin = (story, context) => {
  const skin = context.globals.skin ?? 'default';
  if (skin === 'default') {
    document.documentElement.removeAttribute('data-skin');
  } else {
    document.documentElement.setAttribute('data-skin', skin);
  }
  return story();
};

export const decorators = [
  withThemeByClassName({
    themes: {
      light: 'light',
      dark: 'dark'
    },
    defaultTheme: 'dark'
  }),
  withDirection,
  withSkin
];

export const globalTypes = {
  skin: {
    description: 'Component skin',
    toolbar: {
      title: 'Skin',
      icon: 'paintbrush',
      items: [
        { value: 'default', title: 'Default' },
        { value: 'bezel', title: 'Bezelled' }
      ],
      dynamicTitle: true
    }
  },
  direction: {
    description: 'Layout direction',
    toolbar: {
      title: 'Direction',
      icon: 'transfer',
      items: [
        { value: 'ltr', title: 'LTR' },
        { value: 'rtl', title: 'RTL' }
      ],
      dynamicTitle: true
    }
  }
};

const preview = {
  decorators,
  globalTypes,
  initialGlobals: {
    skin: 'default',
    direction: 'ltr'
  },

  parameters: {
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },

  tags: ['autodocs']
};

export default preview;
