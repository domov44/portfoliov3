import { fetchAPI } from "../fetchAPI";

export async function getSitemapData() {
  const data = await fetchAPI(
    `
    query Sitemap {
      pages(first: 1000, where: { status: PUBLISH }) {
        nodes {
          uri
          modified
        }
      }

      works(first: 1000, where: { status: PUBLISH }) {
        nodes {
          uri
          modified
        }
      }
    }
    `
  );

  return {
    pages: data?.pages?.nodes || [],
    works: data?.works?.nodes || [],
  };
}
