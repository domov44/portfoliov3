import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

export async function POST(request: NextRequest) {
  const secret = request.headers.get('x-revalidate-secret');

  console.log('WEBHOOK RECEIVED', {
  secretPresent: !!secret,
  timestamp: new Date().toISOString(),
});

  if (
    !process.env.REVALIDATE_SECRET ||
    secret !== process.env.REVALIDATE_SECRET
  ) {
    return NextResponse.json(
      { message: 'Unauthorized' },
      { status: 401 }
    );
  }

  try {
    const { postType, slug, path, status } = await request.json();

    if (!['work', 'page', 'galleries'].includes(postType)) {
      return NextResponse.json(
        { message: 'Invalid post type' },
        { status: 400 }
      );
    }

    if (
      typeof slug !== 'string' ||
      !/^[a-z0-9-]+$/.test(slug)
    ) {
      return NextResponse.json(
        { message: 'Invalid slug' },
        { status: 400 }
      );
    }

    if (
      !['publish', 'draft', 'private', 'pending', 'future', 'deleted'].includes(status)
    ) {
      return NextResponse.json(
        { message: 'Invalid status' },
        { status: 400 }
      );
    }

    if (
      typeof path !== 'string' ||
      !/^\/(?:[a-z0-9_-]+\/?)*$/i.test(path)
    ) {
      return NextResponse.json(
        { message: 'Invalid path' },
        { status: 400 }
      );
    }

    const paths = new Set<string>();

    paths.add('/sitemap.xml');

    if (postType === 'work') {
      paths.add('/work');
      paths.add(`/work/${slug}`);
    }

    if (postType === 'page') {
      paths.add(path);
    }

    if (postType === 'galleries') {
      paths.add('/gallery');
    }

    for (const route of paths) {
      revalidatePath(route);
    }

    return NextResponse.json({
      revalidated: true,
      postType,
      slug,
      status,
      paths: Array.from(paths),
    });

  } catch (error) {
    console.error('Next.js revalidation error:', error);

    return NextResponse.json(
      { message: 'Revalidation failed' },
      { status: 500 }
    );
  }
}