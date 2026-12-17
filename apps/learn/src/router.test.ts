import { describe, expect, it } from "vitest";
import { matchRoute, normalizePath, ROUTES } from "./router";

describe("router", () => {
  it("normalizes trailing slashes", () => {
    expect(normalizePath("/")).toBe("/");
    expect(normalizePath("")).toBe("/");
    expect(normalizePath("/lab/m19/")).toBe("/lab/m19");
    expect(normalizePath("/lab/m19//")).toBe("/lab/m19");
  });

  it("opens the lesson at the root, and keeps the older lesson link working", () => {
    expect(matchRoute("/")).toBe("lesson");
    expect(matchRoute("/lesson")).toBe("lesson");
    expect(matchRoute("/lesson/")).toBe("lesson");
    expect(matchRoute("/today")).toBe("today");
  });

  it("matches the routes and nothing else", () => {
    expect(matchRoute("/lab/m19")).toBe("voiceLab");
    expect(matchRoute("/lab/m19/")).toBe("voiceLab");
    expect(matchRoute("/lab")).toBeNull();
    expect(matchRoute("/path")).toBeNull();
    expect(matchRoute("/LAB/M19")).toBeNull();
  });

  it("has exactly three routes", () => {
    expect(Object.values(ROUTES).map((route) => route.path)).toEqual(["/", "/today", "/lab/m19"]);
  });
});
