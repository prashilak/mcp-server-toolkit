import { describe, expect, it } from "vitest";
import * as z from "zod/v4";
import { parseInput, validateInput } from "../src/validation.js";

describe("parseInput", () => {
  it("parses valid input", () => {
    const schema = z.object({ name: z.string().min(1) });
    expect(parseInput(schema, { name: "Ada" })).toEqual({ name: "Ada" });
  });

  it("throws for invalid input", () => {
    const schema = z.object({ age: z.number().int().positive() });
    expect(() => parseInput(schema, { age: -1 })).toThrow();
  });
});

describe("validateInput", () => {
  const schema = z.object({ name: z.string().min(1) });

  it("returns typed data for valid input", () => {
    expect(validateInput(schema, { name: "Grace" })).toEqual({
      success: true,
      data: { name: "Grace" },
    });
  });

  it("returns readable issues for invalid input", () => {
    const result = validateInput(schema, { name: "" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.issues[0]?.path).toBe("name");
    }
  });
});
