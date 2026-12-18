import { getPage } from './lib/requests/web_page';
import PageBlocks from './components/adapter/PageBlocks';

export async function generateMetadata() {
  const data = await getPage('home');
  const page = data?.page;

  const title = page?.seo?.title || 'Ronan Scotet - fullstack and devops developer';
  const description = page?.seo?.metaDesc || 'Hey im Ronan, come to see my portfolio made with love :D.';
  const ogImage = page?.featuredImage?.node?.sourceUrl || '/images/ronanscotet_website.png';

  return {
    metadataBase: new URL('https://www.ronanscotet.com'),
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: ogImage,
          alt: page?.featuredImage?.node?.altText || 'Aperçu de Ronan Scotet Portfolio',
        },
      ],
    },
  };
}

export default async function Page() {
  const data = await getPage('home');
  const page = data?.page;

  return <PageBlocks blocks={page?.blocks?.content || []} />;
}

export const revalidate = 60;
