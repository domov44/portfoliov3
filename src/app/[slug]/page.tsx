import { notFound } from 'next/navigation';
import ComponentAdapter from '../components/adapter/ComponentAdapter';
import MainContent from '../layouts/MainContent';
import { getAllPagesWithSlug, getPage } from '../lib/requests/web_page';
import { getPreviewContext } from '../lib/preview';

const RESERVED_SLUGS = new Set(['home', 'gallery', 'work']);

export async function generateStaticParams() {
  const pages = await getAllPagesWithSlug();

  return (pages?.edges || [])
    .map(({ node }) => node?.slug)
    .filter((slug) => slug && !RESERVED_SLUGS.has(slug))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params, searchParams }) {
  const { slug } = await params;
  const preview = await getPreviewContext();
  const isPreview = preview?.targetType === 'page' && preview.targetId === slug;
  const data = await getPage(slug, isPreview);
  const page = data?.page;

  if (!page) return {};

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
      images: [{
        url: ogImage,
        alt: page?.featuredImage?.node?.altText || 'Aperçu de Ronan Scotet Portfolio',
      }],
    },
  };
}

export default async function DynamicPage({ params, searchParams }) {
  const { slug } = await params;

  if (RESERVED_SLUGS.has(slug)) notFound();

  const preview = await getPreviewContext();
  const isPreview = preview?.targetType === 'page' && preview.targetId === slug;
  const data = await getPage(slug, isPreview);
  const page = data?.page;

  if (!page) notFound();

  return (
    <MainContent>
      {(page?.blocks?.content || []).map((block, index) => (
        <ComponentAdapter
          key={`${block.__typename}-${index}`}
          typename={block.__typename}
          data={block}
        />
      ))}
    </MainContent>
  );
}

export const revalidate = 60;
