export function Repeater({ field, value = [], onChange }: any) {
  return (
    <fieldset>
      <legend>{field.label}</legend>

      {value.map((item: any, i: number) => (
        <div key={i}>
          {field.fields.map((c: any) => (
            <input
              key={c.id}
              aria-label={c.label}
              value={item[c.id] || ""}
              onChange={e => {
                const next = [...value];
                next[i] = { ...next[i], [c.id]: e.target.value };
                onChange(next);
              }}
            />
          ))}

          <button
            type="button"
            onClick={() =>
              onChange(value.filter((_: any, idx: number) => idx !== i))
            }
          >
            Remove
          </button>
        </div>
      ))}

      <button type="button" onClick={() => onChange([...value, {}])}>
        Add
      </button>
    </fieldset>
  );
}
