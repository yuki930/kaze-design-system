import type { Meta, StoryObj } from "@storybook/nextjs";
import { Switch } from "./Switch";

/**
 * Auto-generated minimal story. Replace or extend to document variants.
 * See scripts/generate-stories.mjs.
 */
const meta = {
  title: "Components/Switch",
  component: Switch,
  args: { label: "通知を受け取る" },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
