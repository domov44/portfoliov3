import { getPage } from './lib/requests/web_page';
import MainContent from './layouts/MainContent';
import ComponentAdapter from './components/adapter/ComponentAdapter';
import { getPreviewContext } from './lib/preview';

export async function generateMetadata() {
  const preview = await getPreviewContext();
  const previewId = preview?.targetType === 'page' ? preview.targetId : null;
  const data = await getPage(previewId || 'home', Boolean(previewId));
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
  const preview = await getPreviewContext();
  const previewId = preview?.targetType === 'page' ? preview.targetId : null;
  const data = await getPage(previewId || 'home', Boolean(previewId));
  const page = data?.page;
  const contentPage = page?.blocks?.content || [];

  return (
    <MainContent>
      {contentPage.map((block, index) => (
        <ComponentAdapter
          key={index}
          typename={block.__typename}
          data={block}
        />
      ))}
    </MainContent>
  );
}

export const revalidate = 60;
