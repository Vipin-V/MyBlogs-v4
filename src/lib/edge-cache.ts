// Vercel serves a page from its edge for 5 minutes, then refreshes it in the background.
// No loader data means an error or missing page, which must not be cached.
export const edgeCacheHeaders = ({
  loaderData,
}: {
  loaderData?: unknown;
}): Record<string, string> =>
  loaderData && !(loaderData as { error?: unknown }).error
    ? { "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=21600" }
    : {};
