import { unstable_cache } from 'next/cache';
import { fetchAPI } from "../../fetchAPI";

const MENU_REVALIDATE_SECONDS = 60;

const getHeaderCached = unstable_cache(
    async () => {
        const data = await fetchAPI(GET_HEADER_QUERY, {
            revalidate: MENU_REVALIDATE_SECONDS,
            tags: ['wordpress-menu', 'wordpress-header'],
        });
        return data?.menu;
    },
    ['wordpress-header-menu'],
    { revalidate: MENU_REVALIDATE_SECONDS, tags: ['wordpress-menu', 'wordpress-header'] }
);

const getFooterCached = unstable_cache(
    async () => {
        const data = await fetchAPI(GET_FOOTER_QUERY, {
            revalidate: MENU_REVALIDATE_SECONDS,
            tags: ['wordpress-menu', 'wordpress-footer'],
        });
        return data?.menu;
    },
    ['wordpress-footer-menu'],
    { revalidate: MENU_REVALIDATE_SECONDS, tags: ['wordpress-menu', 'wordpress-footer'] }
);

export async function getHeader() {
    return getHeaderCached();
}

export async function getFooter() {
    return getFooterCached();
}

export async function getGeneralSettings() {
    const data = await fetchAPI(`
        query GET_GENERAL_SETTINGS {
            generalSettings {
                title
                description
                url
                siteIconUrl
            }
        }
    `);

    return data?.generalSettings || null;
}

export async function getSiteIcon() {
    const settings = await getGeneralSettings();
    return settings?.siteIconUrl || null;
}

const GET_HEADER_QUERY = `
    query GET_HEADER {
        menu(id: "header-menu", idType: LOCATION) {
            datamenu {
                city
                logo {
                    node {
                        altText
                        sourceUrl
                    }
                }
                social {
                    socialLinks {
                        socialLink {
                            title
                            url
                            target
                        }
                    }
                }
            }
            menuItems {
                edges {
                    node {
                        id
                        parentId
                        label
                        uri
                        datamenuitem {
                            image {
                                node {
                                    altText
                                    sourceUrl
                                }
                            }
                        }
                    }
                }
            }
        }
    }
`;

const GET_FOOTER_QUERY = `
    query GET_FOOTER {
        menu(id: "footer-menu", idType: LOCATION) {
            datamenu {
                logo {
                    node {
                        altText
                        sourceUrl
                    }
                }
            }
            datafooter {
                dataFooter {
                    title
                    url
                    target
                }
            }
            menuItems {
                edges {
                    node {
                        id
                        parentId
                        label
                        uri
                    }
                }
            }
        }
    }
`;