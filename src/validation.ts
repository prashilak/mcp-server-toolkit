import type { ZodType } from "zod";

/** Parse unknown input with a Zod schema and return a typed value. */
export function parseInput<T>(schema: ZodType<T>, input: unknown): T {
  return schema.parse(input);
}

/** Validate unknown input without throwing. */
export function validateInput<T>(
  schema: ZodType<T>,
  input: unknown,
):
  | { success: true; data: T }
  | { success: false; issues: Array<{ path: string; message: string }> } {
  const result = schema.safeParse(input);

  if (result.success) {
    return { success: true, data: result.data };
  }

  return {
    success: false,
    issues: result.error.issues.map((issue) => ({
      path: issue.path.map(String).join("."),
      message: issue.message,
    })),
  };
}
