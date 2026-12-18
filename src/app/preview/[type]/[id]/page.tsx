import { notFound } from 'next/navigation';
import PageBlocks from '../../../components/adapter/PageBlocks';
import WorkContent from '../../../components/sections/work/single/WorkContent';
import { getPreviewContext } from '../../../lib/preview';
import { getPage } from '../../../lib/requests/web_page';
import { getWorkBySlug } from '../../../lib/requests/work';

export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Preview',
  robots: { index: false, follow: false },
};

export default async function PreviewPage({ params }) {
  const { type, id } = await params;

  if (!['page', 'work'].includes(type) || !/^\d+$/.test(id)) notFound();

  const preview = await getPreviewContext(type, id);
  if (!preview) notFound();

  if (type === 'work') {
    const workData = await getWorkBySlug(id, true);
    if (!workData?.work) notFound();
    return <WorkContent work={workData.work} />;
  }

  const pageData = await getPage(id, true);
  if (!pageData?.page) notFound();

  return <PageBlocks blocks={pageData.page.blocks?.content || []} />;
}