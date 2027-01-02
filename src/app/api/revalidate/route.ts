import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath, revalidateTag } from 'next/cache';

const WORDPRESS_CONTENT_TAG = 'wordpress-content';

export async function POST(request: NextRequest) {
  const secret = request.headers.get('x-revalidate-secret');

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
      !/^[a-z0-9_-]+$/i.test(slug)
    ) {
      return NextResponse.json(
        { message: 'Invalid slug' },
        { status: 400 }
      );
    }

    if (
      !['publish', 'draft', 'private', 'pending', 'future', 'trash', 'deleted'].includes(status)
    ) {
      return NextResponse.json(
        { message: 'Invalid status' },
        { status: 400 }
      );
    }

    if (
      typeof path !== 'string' ||
      path.length > 1024 ||
      !/^\/(?:[a-z0-9_-]+\/?)*$/i.test(path)
    ) {
      return NextResponse.json(
        { message: 'Invalid path' },
        { status: 400 }
      );
    }

    const originalSlug = status === 'trash'
      ? slug.replace(/__trashed$/, '')
      : slug;
    const originalPath = status === 'trash'
      ? path.replace(/__trashed(?=\/?$)/, '')
      : path;

    if (!originalSlug) {
      return NextResponse.json(
        { message: 'Invalid slug' },
        { status: 400 }
      );
    }

    revalidateTag(WORDPRESS_CONTENT_TAG, { expire: 0 });

    const paths = new Set<string>(['/sitemap.xml', '/']);

    if (postType === 'work') {
      paths.add('/work');
      paths.add(`/work/${originalSlug}`);
    }

    if (postType === 'page') {
      paths.add(originalPath);
    }

    if (postType === 'galleries') {
      paths.add('/gallery');
    }

    for (const route of paths) {
      revalidatePath(route);
    }

    if (postType === 'work') {
      revalidatePath('/work/[slug]', 'page');
    }

    return NextResponse.json({
      revalidated: true,
      postType,
      slug,
      status,
      tag: WORDPRESS_CONTENT_TAG,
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