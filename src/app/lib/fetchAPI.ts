const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;
const WORDPRESS_REVALIDATE_SECONDS = 60;

export async function fetchAPI(
    query = "",
    {
        variables,
        revalidate = WORDPRESS_REVALIDATE_SECONDS,
        tags = [],
        authorization,
        previewId,
    }: Record<string, any> = {}
) {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    const isPreview = previewId !== undefined && previewId !== null;

    if (authorization) {
        headers.Authorization = `Bearer ${authorization}`;
    } else if (isPreview) {
        const previewJwt = process.env.WORDPRESS_AUTH_REFRESH_TOKEN;
        if (!previewJwt) {
            throw new Error("WordPress preview credentials are not configured");
        }
        headers.Authorization = `Bearer ${previewJwt}`;
    } else if (process.env.WORDPRESS_AUTH_REFRESH_TOKEN) {
        headers["Authorization"] =
            `Bearer ${process.env.WORDPRESS_AUTH_REFRESH_TOKEN}`;
    }

    if (isPreview) {
        headers["X-GraphQL-Preview"] = `database_id=${previewId}`;
    }

    // WPGraphQL Plugin must be enabled
    const res = await fetch(API_URL, {
        headers,
        method: "POST",
        ...(authorization || isPreview
            ? { cache: "no-store" as const }
            : { next: { revalidate, tags } }),
        body: JSON.stringify({
            query,
            variables,
        }),
    });

    const json = await res.json();
    if (json.errors) {
        console.error(json.errors);
        throw new Error("Failed to fetch API");
    }
    return json.data;
}