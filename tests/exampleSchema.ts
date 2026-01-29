import type { FormSchema } from "../core/schema";

export const demoSchema: FormSchema = {
  fields: [
    {
      id: "name",
      label: "Full Name",
      validation: [{ type: "required" }],
    },
    {
      id: "age",
      label: "Age",
      validation: [{ type: "min", value: 2 }],
    },
  ],
};
