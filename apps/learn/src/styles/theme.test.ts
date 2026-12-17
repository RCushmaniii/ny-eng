import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

/** Reads every `--ee-*` declaration in a stylesheet into a name → value record. */
function readThemeValues(relativePath: string): Record<string, string> {
  const path = fileURLToPath(new URL(relativePath, import.meta.url));
  const css = readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const values: Record<string, string> = {};
  for (const match of css.matchAll(/(--ee-[\w-]+)\s*:\s*([^;}]+);/g)) {
    const name = match[1];
    const value = match[2];
    if (name === undefined || value === undefined) continue;
    if (name in values) {
      throw new Error(`${name} is declared more than once in ${relativePath}`);
    }
    values[name] = value.trim().toLowerCase();
  }
  return values;
}

describe("theme values", () => {
  const source = readThemeValues("../../../../src/styles/executive-english-theme.css");
  const app = readThemeValues("./theme.css");

  it("finds the --ee-* values in the source-of-truth file", () => {
    expect(Object.keys(source).length).toBeGreaterThanOrEqual(18);
    expect(source["--ee-paper"]).toBe("#f6f3ec");
  });

  it("declares exactly the same names as the root theme file", () => {
    expect(Object.keys(app).sort()).toEqual(Object.keys(source).sort());
  });

  it("uses exactly the same value for every name", () => {
    expect(app).toEqual(source);
  });
});
