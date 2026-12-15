import './styles/globals.css';
import './styles/styles.css';
import './styles/theme.css';
import './styles/generique.css';
import './fonts/fonts.css';
import LayoutStructure from './layouts/LayoutStructure';
import { getHeader, getFooter } from './lib/requests/menu/queries';

export const metadata = {
  metadataBase: new URL('https://www.ronanscotet.com'),
  title: 'Ronan Scotet - fullstack and devops developer',
  description: 'Hey im Ronan, come to see my portfolio made with love :D. I manage web applications from A to Z, throughout the devops cycle.',
  openGraph: {
    title: 'Ronan Scotet - fullstack and devops developer',
    description: 'Hey im Ronan, come to see my portfolio made with love :D. I manage web applications from A to Z, throughout the devops cycle.',
    images: [
      {
        url: '/images/ronanscotet_website.png',
        alt: 'Aperçu de Ronan Scotet Portfolio',
      },
    ],
  },
};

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