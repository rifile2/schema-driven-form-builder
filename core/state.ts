import { useState } from "react";
import { FormSchema } from "./schema";

export function useFormState(schema: FormSchema) {
  const [values, setValues] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, any>>({});

  const setValue = (id: string, value: any) => {
    setValues(v => ({ ...v, [id]: value }));
  };

  return {
    values,
    errors,
    setValue,
    setErrors,
  };
}
