export function validateSchema(schema: FormSchema) {
  const ids = new Set<string>();

  function walk(fields: any[]) {
    for (const f of fields) {
      if (ids.has(f.id)) {
        throw new Error(`Duplicate field id: ${f.id}`);
      }
      ids.add(f.id);

      if (f.required && f.visibleWhen) {
        throw new Error(
          `Hidden required field not allowed: ${f.id}`
        );
      }

      if (f.fields) walk(f.fields);
    }
  }

  walk(schema.fields);
}
