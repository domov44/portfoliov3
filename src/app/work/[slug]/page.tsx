import { notFound } from 'next/navigation';
import { getWorkBySlug } from '../../lib/requests/work';
import WorkContent from '../../components/sections/work/single/WorkContent';

async function getWorkCached(slug) {
  try {
    return await getWorkBySlug(slug);
  } catch (error) {
    console.error('Erreur lors de la récupération du travail:', error);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const workData = await getWorkCached(slug);
  const work = workData?.work;
  if (!work) return {};

  const title = work.seo?.title || work.title || 'Ronan Scotet - Work';
  const description =
    work.seo?.metaDesc ||
    work.works?.description?.substring(0, 160) ||
    'Projet développé par Ronan Scotet.';
  const ogImage =
    work.featuredImage?.sourceUrl ||
    'https://www.ronanscotet.com/images/ronanscotet_website.png';

  return {
    metadataBase: new URL('https://www.ronanscotet.com'),
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://www.ronanscotet.com/work/${slug}`,
      type: 'article',
      images: [
        {
          url: ogImage,
          alt: work.featuredImage?.altText || work.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

async function Page({ params }) {
  const { slug } = await params;

  const workData = await getWorkCached(slug);

  if (!workData || workData.work === null) {
    notFound();
  }

  return <WorkContent work={workData.work} />;
}

export const revalidate = 60;

export default Page;