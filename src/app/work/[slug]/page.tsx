import { notFound } from 'next/navigation';
import { getAllWorks, getWorkBySlug } from '../../lib/requests/work';
import WorkContent from '../../components/sections/work/single/WorkContent';

export const revalidate = 3600;
export const dynamicParams = true;

async function getWorkCached(slug: string) {
  try {
    return await getWorkBySlug(slug);
  } catch (error) {
    console.error('Erreur lors de la récupération du travail:', error);
    return null;
  }
}

export async function generateStaticParams() {
  try {
    const works = await getAllWorks();
    const nodes = works?.nodes || [];

    return nodes
      .filter((work) => work?.slug)
      .map((work) => ({
        slug: work.slug,
      }));
  } catch (error) {
    console.error('Erreur lors de la récupération des projets pour le build:', error);
    return [];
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
      url: `https://www.ronanscotet.com/works/${slug}`,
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

export default async function Page({ params }) {
  const { slug } = await params;

  const workData = await getWorkCached(slug);

  if (!workData?.work) {
    notFound();
  }

  return <WorkContent work={workData.work} />;
}