const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;
const WORDPRESS_REVALIDATE_SECONDS = 60;

export async function fetchAPI(
    query = "",
    {
        variables,
        revalidate = WORDPRESS_REVALIDATE_SECONDS,
        tags = [],
    }: Record<string, any> = {}
) {
    const headers = { "Content-Type": "application/json" };

    if (process.env.WORDPRESS_AUTH_REFRESH_TOKEN) {
        headers["Authorization"] =
            `Bearer ${process.env.WORDPRESS_AUTH_REFRESH_TOKEN}`;
    }

    // WPGraphQL Plugin must be enabled
    const res = await fetch(API_URL, {
        headers,
        method: "POST",
        next: { revalidate, tags },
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