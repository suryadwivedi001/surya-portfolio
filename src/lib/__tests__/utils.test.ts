import { describe, it, expect } from "vitest";
import { formatDate, slugify, calculateReadingTime } from "../utils";

describe("formatDate", () => {
  it("formats a standard date string", () => {
    expect(formatDate("2026-03-02")).toBe("Mar 2, 2026");
  });

  it("formats ISO date string", () => {
    expect(formatDate("2024-12-25T00:00:00Z")).toBe("Dec 25, 2024");
  });

  it("returns 'Invalid Date' for empty string", () => {
    expect(formatDate("")).toBe("Invalid Date");
  });

  it("returns 'Invalid Date' for garbage input", () => {
    expect(formatDate("not-a-date")).toBe("Invalid Date");
  });
});

describe("slugify", () => {
  it("converts title to lowercase slug", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it("strips special characters", () => {
    expect(slugify("What's New in AI?")).toBe("whats-new-in-ai");
  });

  it("collapses multiple spaces and dashes", () => {
    expect(slugify("Too   Many   Spaces")).toBe("too-many-spaces");
    expect(slugify("too---many---dashes")).toBe("too-many-dashes");
  });

  it("handles empty string", () => {
    expect(slugify("")).toBe("");
  });

  it("handles unicode characters", () => {
    expect(slugify("Café Résumé")).toBe("caf-rsum");
  });
});

describe("calculateReadingTime", () => {
  it("returns 1 min for short content", () => {
    expect(calculateReadingTime("Hello world")).toBe(1);
  });

  it("calculates correctly for ~200 words", () => {
    const words = Array(200).fill("word").join(" ");
    expect(calculateReadingTime(words)).toBe(1);
  });

  it("calculates correctly for ~400 words", () => {
    const words = Array(400).fill("word").join(" ");
    expect(calculateReadingTime(words)).toBe(2);
  });

  it("returns 1 for empty string", () => {
    expect(calculateReadingTime("")).toBe(1);
  });

  it("calculates correctly for long content", () => {
    const words = Array(1000).fill("word").join(" ");
    expect(calculateReadingTime(words)).toBe(5);
  });
});
