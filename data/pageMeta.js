/* Title, description, canonical and share data of a page, from one call */
import { SITE } from './siteData';

export const SHARE_IMAGE = { url: '/og-image.jpg', width: 1200, height: 630, alt: `${SITE.name}, auch samstags geöffnet` };

/* longTitle: a title that already carries the place and needs no name after it */
export function pageMeta({ title, longTitle, description, path, type = 'website' }) {
  const fullTitle = longTitle || `${title} | ${SITE.name}`;
  const url = `${SITE.url}${path}`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: { title: fullTitle, description, url, type, siteName: SITE.name, locale: 'de_CH', images: [SHARE_IMAGE] },
  };
}
