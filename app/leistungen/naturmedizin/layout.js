import { SITE } from '@/data/siteData';
import { SHARE_IMAGE } from '@/data/pageMeta';

/* The page itself stays as it is. This adds the target of the skip link and the share data. */
export const metadata = {
  openGraph: { url: `${SITE.url}/leistungen/naturmedizin`, type: 'article', siteName: SITE.name, locale: 'de_CH', images: [SHARE_IMAGE] },
};

export default function NaturmedizinLayout({ children }) {
  return <div id="main" tabIndex={-1}>{children}</div>;
}
