import { describe, it, expect } from "vitest";
import { safeSlug } from "../content";

describe("safeSlug (path traversal prevention)", () => {
  it("returns a simple slug unchanged", () => {
    expect(safeSlug("hello-world")).toBe("hello-world");
  });

  it("strips directory traversal attempts", () => {
    expect(safeSlug("../../etc/passwd")).toBe("passwd");
  });

  it("strips dots from path traversal", () => {
    expect(safeSlug("../secret")).toBe("secret");
  });

  it("handles slug with special characters", () => {
    // path.basename strips path parts, then regex strips non-alphanumeric except _ and -
    expect(safeSlug("hello world!@#$")).toBe("helloworld");
  });

  it("handles empty string", () => {
    // path.basename("") returns ""
    expect(safeSlug("")).toBe("");
  });

  it("handles slug with only special characters", () => {
    expect(safeSlug("!@#$%^&*()")).toBe("");
  });

  it("preserves underscores and hyphens", () => {
    expect(safeSlug("my_post-title")).toBe("my_post-title");
  });

  it("strips absolute path attempts", () => {
    expect(safeSlug("/etc/passwd")).toBe("passwd");
  });

  it("strips URL-encoded path traversal", () => {
    // %2F is not a real slash at file system level, but gets sanitized by regex
    const result = safeSlug("..%2F..%2Fetc%2Fpasswd");
    expect(result).not.toContain("/");
    expect(result).not.toContain("..");
  });

  it("handles unicode characters by stripping them", () => {
    expect(safeSlug("café")).toBe("caf");
  });
});
