import { sb } from "storybook/test";

sb.mock(import("lodash-es"));
sb.mock(import("lodash-es/add"));
sb.mock(import("lodash-es/sum"));
sb.mock(import("uuid"));

import "../src/stories/components";
import addonDocs from "@storybook/addon-docs";
import addonA11y from "@storybook/addon-a11y";
import { definePreview } from "@storybook/react-vite";

export default definePreview({
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },

  tags: ["vitest"],
  addons: [addonA11y(), addonDocs()],
});
