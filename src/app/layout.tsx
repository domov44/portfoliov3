import './styles/globals.css';
import './styles/styles.css';
import './styles/theme.css';
import './styles/generique.css';
import './fonts/fonts.css';
import LayoutStructure from './layouts/LayoutStructure';
import { getHeader, getFooter, getGeneralSettings } from './lib/requests/menu/queries';

export async function generateMetadata() {
  const generalSettings = await getGeneralSettings();
  const siteIconUrl = generalSettings?.siteIconUrl;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const description = generalSettings?.description?.replace(/&amp;/g, '&');

  return {
    ...(siteUrl && { metadataBase: new URL(siteUrl) }),
    ...(generalSettings?.title && { title: generalSettings.title }),
    ...(description && { description: description }),
    icons: siteIconUrl
      ? {
          icon: [{ url: siteIconUrl }],
          shortcut: [{ url: siteIconUrl }],
          apple: [{ url: siteIconUrl }],
        }
      : undefined,
  };
}

export default async function RootLayout({ children }) {
  const headerData = await getHeader();
  const footerData = await getFooter();
  const footerLink = footerData?.datafooter?.dataFooter || null;

  const logo =
    headerData?.datamenu?.logo?.node
      ? {
          sourceUrl: headerData.datamenu.logo.node.sourceUrl || '',
          altText: headerData.datamenu.logo.node.altText || '',
        }
      : null;

  const city =
    headerData?.datamenu?.city
      ? headerData.datamenu.city || ''
      : null;

  const socialLinks =
    headerData?.datamenu?.social?.socialLinks
      ?.map((item) => item?.socialLink)
      ?.filter((link) => link?.title && link?.url) || [];

  return (
    <html lang="en">
      <body data-theme="dark">
        <LayoutStructure
          menuItems={headerData?.menuItems?.edges || []}
          logo={logo}
          city={city}
          socialLinks={socialLinks}
          footerLink={footerLink}
        >
          {children}
        </LayoutStructure>
      </body>
    </html>
  );
}

export const revalidate = 60;