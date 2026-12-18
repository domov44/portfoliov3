const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;
const WORDPRESS_REVALIDATE_SECONDS = 60;

export async function fetchAPI(
    query = "",
    {
        variables,
        revalidate = WORDPRESS_REVALIDATE_SECONDS,
        tags = [],
        authorization,
        preview = false,
    }: Record<string, any> = {}
) {
    const headers: Record<string, string> = { "Content-Type": "application/json" };

    if (authorization) {
        headers.Authorization = `Bearer ${authorization}`;
    } else if (preview) {
        const username = process.env.WORDPRESS_PREVIEW_USERNAME;
        const appPassword = process.env.WORDPRESS_PREVIEW_APP_PASSWORD;
        if (!username || !appPassword) {
            throw new Error("WordPress preview credentials are not configured");
        }
        headers.Authorization = `Basic ${Buffer.from(`${username}:${appPassword.replace(/\s/g, "")}`).toString("base64")}`;
    } else if (process.env.WORDPRESS_AUTH_REFRESH_TOKEN) {
        headers["Authorization"] =
            `Bearer ${process.env.WORDPRESS_AUTH_REFRESH_TOKEN}`;
    }

    // WPGraphQL Plugin must be enabled
    const res = await fetch(API_URL, {
        headers,
        method: "POST",
        ...(authorization || preview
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