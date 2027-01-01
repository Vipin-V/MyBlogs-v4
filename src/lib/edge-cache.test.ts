import { describe, expect, it } from "vitest";
import { edgeCacheHeaders } from "./edge-cache";

describe("edgeCacheHeaders", () => {
  it("caches good pages only", () => {
    expect(edgeCacheHeaders({ loaderData: { error: null } })).toHaveProperty("Cache-Control");
    expect(edgeCacheHeaders({ loaderData: { error: "Wisp down" } })).toEqual({});
    expect(edgeCacheHeaders({})).toEqual({});
  });
});
