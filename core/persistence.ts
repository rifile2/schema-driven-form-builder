const KEY = "form-autosave";

export function save(values: any, version: number) {
  localStorage.setItem(
    KEY,
    JSON.stringify({ values, version })
  );
}

export function load(version: number) {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;

  const parsed = JSON.parse(raw);
  if (parsed.version !== version) return null;

  return parsed.values;
}
