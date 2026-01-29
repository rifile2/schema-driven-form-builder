import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  stories: ["../ui/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-essentials"],
};

export default config;
