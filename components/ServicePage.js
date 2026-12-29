import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { getService, getServices } from '@/data/services';
import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { TEAM } from '@/data/team';
import { articlesFor } from '@/data/articles';
import { CLINIC, breadcrumb } from '@/data/clinicSchema';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import DoctorLinks from '@/components/DoctorLinks';
import { ServiceRail, ServicePager } from '@/components/ServiceNav';
import BookingBox from '@/components/BookingBox';

/* Services done by one doctor only. All other services are done by both. */
const ONLY = { verkehrsmedizin: ['awad-abuawad'] };

/* One layout for every service page, also for /verkehrsmedizin */
export default function ServicePage({ slug }) {
  const service = getService(slug);
  const { h1, sections, faqs, relatedSlugs, metaDesc } = SERVICE_TEXTS[slug];
  const articles = articlesFor(slug);
  const doctors = ONLY[slug] ? TEAM.filter((d) => ONLY[slug].includes(d.slug)) : TEAM;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE.url}${service.href}#service`,
    name: service.title,
    description: metaDesc,
    url: `${SITE.url}${service.href}`,
    image: `${SITE.url}${service.img}`,
    provider: CLINIC,
    areaServed: { '@type': 'City', name: 'Dübendorf' },
  };

  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumb(['Leistungen', '/leistungen'], [service.title, service.href])} />

      <PageHead back={['Alle Leistungen', '/leistungen']} title={h1} text={service.text} photo={{ src: service.img, alt: service.imgAlt }}>
        <ServiceRail slug={slug} />
      </PageHead>

      <div className="wrap page">
        <div className="prose">
          {sections.map((s) => (
            <section key={s.heading} className={s.heading === 'Dringende Fälle' ? 'urgent' : undefined}>
              <h2>{s.heading}</h2>
              {s.text && <p>{s.text}</p>}
              {s.items && <ul>{s.items.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
        </div>

        {faqs && (
          <section className="block">
            <h2>Häufige Fragen</h2>
            <div className="faqGrid">
              {faqs.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}
            </div>
          </section>
        )}

        <section className="block">
          <h2>{doctors.length > 1 ? 'Ihre Ärzte' : 'Ihr Arzt'}</h2>
          <DoctorLinks doctors={doctors} />
        </section>

        <BookingBox />

        <section className="block">
          <h2>Weiterlesen</h2>
          <ul className="linkList" role="list">
            {articles.map((a) => <li key={a.slug}><Link href={`/ratgeber/${a.slug}`}>{a.title}</Link><span>{a.intro}</span></li>)}
            {getServices(relatedSlugs).map((s) => <li key={s.slug}><Link href={s.href}>{s.title}</Link><span>{s.text}</span></li>)}
          </ul>
        </section>
      </div>
      <ServicePager slug={slug} />
    </main>
  );
}
