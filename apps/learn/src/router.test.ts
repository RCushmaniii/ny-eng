import { describe, expect, it } from "vitest";
import { matchRoute, normalizePath, ROUTES } from "./router";

describe("router", () => {
  it("normalizes trailing slashes", () => {
    expect(normalizePath("/")).toBe("/");
    expect(normalizePath("")).toBe("/");
    expect(normalizePath("/lab/m19/")).toBe("/lab/m19");
    expect(normalizePath("/lab/m19//")).toBe("/lab/m19");
  });

  it("matches the two routes and nothing else", () => {
    expect(matchRoute("/")).toBe("today");
    expect(matchRoute("/lab/m19")).toBe("voiceLab");
    expect(matchRoute("/lab/m19/")).toBe("voiceLab");
    expect(matchRoute("/lab")).toBeNull();
    expect(matchRoute("/path")).toBeNull();
    expect(matchRoute("/LAB/M19")).toBeNull();
  });

  it("has exactly the two routes the navigation links to", () => {
    expect(Object.values(ROUTES).map((route) => route.path)).toEqual(["/", "/lesson", "/lab/m19"]);
  });
});
