import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("leaves default search values out of the home URL", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const href = (q: string, page: number) =>
      router.buildLocation({ to: "/", search: { q, tag: "All", page } }).href;

    expect(href("", 1)).toBe("/");
    expect(href("", 2)).toBe("/?page=2");
    expect(href("claude", 1)).toBe("/?q=claude");
  });
});
