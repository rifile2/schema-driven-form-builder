import type { ValidationRule } from "./schema";

export async function validateValue(
  value: unknown,
  rules: ValidationRule[] = []
): Promise<string | null> {
  for (const rule of rules) {
    if (rule.type === "required" && !value) {
      return "Required field";
    }

    if (
      rule.type === "min" &&
      typeof value === "string" &&
      value.length < rule.value
    ) {
      return `Minimum ${rule.value} characters`;
    }
  }

  return null;
}
