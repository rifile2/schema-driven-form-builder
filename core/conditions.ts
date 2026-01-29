export type Condition =
  | { field: string; equals: unknown }
  | { field: string; notEquals: unknown };

export function evaluateCondition(
  condition: Condition,
  values: Record<string, unknown>
): boolean {
  const currentValue = values[condition.field];

  if ("equals" in condition) {
    return currentValue === condition.equals;
  }

  if ("notEquals" in condition) {
    return currentValue !== condition.notEquals;
  }

  return true;
}
