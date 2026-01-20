import type { Preview } from "@storybook/react";
import "@lens/my-ui/styles.css";

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    layout: "centered",
  },
};

export default preview;

