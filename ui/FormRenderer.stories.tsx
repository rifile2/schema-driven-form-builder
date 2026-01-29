import type { Meta, StoryObj } from "@storybook/react";
import { FormRenderer } from "../core/FormRenderer";
import { demoSchema } from "../tests/exampleSchema";

const meta: Meta<typeof FormRenderer> = {
  title: "Form Builder/FormRenderer",
  component: FormRenderer,
};

export default meta;
type Story = StoryObj<typeof FormRenderer>;

export const Default: Story = {
  args: { schema: demoSchema },
};

export const EmptyForm: Story = {
  args: { schema: { fields: [] } },
};

export const ValidationError: Story = {
  args: {
    schema: {
      fields: [
        {
          id: "name",
          label: "Name",
          validation: [{ type: "required" }],
        },
      ],
    },
  },
};
