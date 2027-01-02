import { unstable_cache } from "next/cache";

const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;
const WORDPRESS_REVALIDATE_SECONDS = 60;
const WORDPRESS_CONTENT_TAG = "wordpress-content";

type FetchAPIOptions = {
    variables?: Record<string, unknown>;
    revalidate?: number;
    tags?: string[];
    authorization?: string;
    previewId?: string | number;
};

export async function fetchAPI(
    query = "",
    options: FetchAPIOptions = {}
) {
    const {
        variables,
        revalidate = WORDPRESS_REVALIDATE_SECONDS,
        tags = [],
        authorization,
        previewId,
    } = options;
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
    }

    if (isPreview) {
        headers["X-GraphQL-Preview"] = `database_id=${previewId}`;
    }

    const fetchData = async (
        requestQuery: string,
        requestVariables?: Record<string, unknown>
    ) => {
        if (!API_URL) {
            throw new Error("WordPress API URL is not configured");
        }

        const res = await fetch(API_URL, {
            headers,
            method: "POST",
            cache: "no-store",
            body: JSON.stringify({
                query: requestQuery,
                variables: requestVariables,
            }),
        });

        if (!res.ok) {
            throw new Error(`Failed to fetch API: HTTP ${res.status}`);
        }

        const json = await res.json();
        if (json.errors) {
            console.error(json.errors);
            throw new Error("Failed to fetch API");
        }

        return json.data;
    };

    if (authorization || isPreview) {
        return fetchData(query, variables);
    }

    const getCachedData = unstable_cache(
        fetchData,
        [API_URL ?? ""],
        {
            revalidate,
            tags: [...new Set([WORDPRESS_CONTENT_TAG, ...tags])],
        }
    );

    return getCachedData(query, variables);
}