import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { SERVICES_INTRO, SERVICE_GROUPS } from '@/data/services';
import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { CLINIC_ID, breadcrumb } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import ServiceIndex from '@/components/ServiceIndex';
import BookingBox from '@/components/BookingBox';

export const metadata = pageMeta({
  title: 'Leistungen in Dübendorf',
  description: 'Alle Leistungen der Hausarztpraxis Dübendorf: Akutsprechstunde, Labor, EKG, Vorsorge, Impfungen und Verkehrsmedizin. Sprechstunde nur mit Termin.',
  path: '/leistungen',
});

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${SITE.url}/leistungen#page`,
  url: `${SITE.url}/leistungen`,
  name: 'Leistungen in Dübendorf',
  description: SERVICES_INTRO,
  inLanguage: 'de-CH',
  about: { '@id': CLINIC_ID },
  mainEntity: {
    '@type': 'OfferCatalog',
    name: 'Leistungen',
    itemListElement: SERVICE_GROUPS.map((group) => ({
      '@type': 'OfferCatalog',
      name: group.title,
      itemListElement: group.services.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.text,
          url: `${SITE.url}${s.href || `/leistungen#${s.slug}`}`,
        },
      })),
    })),
  },
};

/* Services without a page of their own: the full text is here */
function serviceDetails(service) {
  if (service.href) return null;
  return (
    <div className="rowDetails">
      {SERVICE_TEXTS[service.slug].sections.map((s) => (
        <div key={s.heading}><h4>{s.heading}</h4><p>{s.text}</p></div>
      ))}
    </div>
  );
}

export default function LeistungenPage() {
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={pageSchema} />
      <JsonLd data={breadcrumb(['Leistungen', '/leistungen'])} />
      <PageHead back={['Startseite', '/']} title="Leistungen in Dübendorf" text={SERVICES_INTRO} />
      <div className="wrap page">
        <ServiceIndex level={2} renderDetails={serviceDetails} />
        <p><Link href="/#naturmedizin" className="textLink">Regenerative Medizin &amp; Longevity</Link></p>
        <BookingBox />
      </div>
    </main>
  );
}
