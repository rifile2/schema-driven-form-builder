import { useState } from "react";
import { evaluateCondition } from "./conditions";
import { validateValue } from "./validation";
import type { FormSchema } from "./schema";

export function FormRenderer({
  schema,
  onSubmit,
}: {
  schema: FormSchema;
  onSubmit?: (values: Record<string, string>) => void;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string | null>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(values);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md space-y-4 rounded-[var(--radius-md)] border p-6"
    >
      {schema.fields.map((f) => {
        if (f.when && !evaluateCondition(f.when, values)) return null;

        return (
          <div key={f.id} className="flex flex-col gap-1">
            <label htmlFor={f.id} className="text-sm font-medium">
              {f.label}
            </label>

            <input
              id={f.id}
              className="
                rounded-[var(--radius-sm)]
                border px-3 py-2 text-sm
                focus:outline-none
                focus:ring-2
                focus:ring-[rgb(var(--color-primary))]
              "
              value={values[f.id] ?? ""}
              onChange={async (e) => {
                const v = e.target.value;
                setValues((p) => ({ ...p, [f.id]: v }));
                const err = await validateValue(v, f.validation);
                setErrors((p) => ({ ...p, [f.id]: err }));
              }}
            />

            {errors[f.id] && (
              <span
                role="alert"
                className="text-xs text-[rgb(var(--color-danger))]"
              >
                {errors[f.id]}
              </span>
            )}
          </div>
        );
      })}

      <button
        type="submit"
        className="
          mt-4 w-full rounded-[var(--radius-sm)]
          bg-[rgb(var(--color-primary))]
          py-2 text-sm font-medium text-white
          hover:opacity-90
          focus:outline-none focus:ring-2
        "
      >
        Submit
      </button>
    </form>
  );
}
