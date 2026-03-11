import { defineMain } from "@storybook/react-vite/node";
export default defineMain({
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],

  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-mcp",
  ],

  framework: "@storybook/react-vite",

  previewAnnotations: [],

  features: {
    developmentModeForBuild: true,
    experimentalTestSyntax: true,
    experimentalComponentsManifest: true,
  },

  core: {
    disableWhatsNewNotifications: true,
  },

  previewHead: (head) => `
    ${head}
    
    <style>
      /* explicitly set monospace font stack to workaround inconsistent fonts in Chromatic */
      pre, code, kbd, samp {
        font-family:
          ui-monospace,
          Menlo,
          Monaco,
          "Cascadia Mono",
          "Segoe UI Mono",
          "Roboto Mono",
          "Oxygen Mono",
          "Ubuntu Monospace",
          "Source Code Pro",
          "Fira Mono",
          "Droid Sans Mono",
          "Courier New",
          monospace;
      }
    </style>
  `,

  viteFinal: (config) => ({
    ...config,
    optimizeDeps: { ...config.optimizeDeps, force: true },
    server: {
      ...config.server,
      fs: {
        ...config.server?.fs,
        allow: [
          "stories",
          "src",
          "template-stories",
          "node_modules",
          ...(config.server?.fs?.allow || []),
        ],
      },
    },
  }),
});
