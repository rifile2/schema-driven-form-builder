export type ValidationRule =
  | { type: "required" }
  | { type: "min"; value: number };

export interface FormField {
  id: string;
  label: string;
  validation?: ValidationRule[];
  when?: {
    field: string;
    equals: unknown;
  };
}

export interface FormSchema {
  fields: FormField[];
}
