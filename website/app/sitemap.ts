import type { MetadataRoute } from 'next';
import { source } from '../lib/source';

export const dynamic = 'force-static';

const SITE_ORIGIN = 'https://temporal-fns.frantss.uy';

export default function sitemap(): MetadataRoute.Sitemap {
  return source.getPages().map((page) => {
    const path = page.url.endsWith('/') ? page.url : `${page.url}/`;
    return { url: new URL(path, SITE_ORIGIN).href };
  });
}
