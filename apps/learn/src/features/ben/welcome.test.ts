import { expect, test } from "vitest";
import { welcome } from "./welcome";

const lines = (value: unknown): string[] =>
  typeof value === "string" ? [value] : Object.values(value as object).flatMap(lines);

test("the Spanish start screen is complete Mexican Spanish, addressed as tú", () => {
  const { en, es } = welcome;
  expect(lines(es)).toHaveLength(lines(en).length);
  const same = lines(es).filter((line) => lines(en).includes(line));
  expect(same).toEqual(["2 min"]);
  expect(lines(es).join(" ")).not.toMatch(
    /\b(vosotr|vuestr|vale|coger|ordenador|usted|su inglés|coaching)\b/i,
  );
});
test("the Spanish screen says the conversation itself is in English", () => {
  expect(welcome.es.ease).toContain("La conversación será en inglés");
});
