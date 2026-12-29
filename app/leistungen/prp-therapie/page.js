import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { getServices } from '@/data/services';
import { PRP_TEXT as T } from '@/data/prpText';
import { CLINIC, breadcrumb } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import BookingBox from '@/components/BookingBox';

const PATH = '/leistungen/prp-therapie';

export const metadata = pageMeta({ longTitle: T.metaTitle, description: T.metaDesc, path: PATH, type: 'article' });

const schema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE.url}${PATH}#service`,
  name: T.title,
  description: T.intro,
  url: `${SITE.url}${PATH}`,
  image: `${SITE.url}${T.images[0].src}`,
  provider: CLINIC,
  areaServed: { '@type': 'City', name: 'Dübendorf' },
};

const paragraphs = (list) => list.map((p) => <p key={p}>{p}</p>);

export default function PrpPage() {
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={schema} />
      <JsonLd data={breadcrumb(['Leistungen', '/leistungen'], [T.title, PATH])} />
      <PageHead back={['Alle Leistungen', '/leistungen']} title={T.h1} photo={T.images[0]} />
      <div className="wrap page">
        <div className="prose proseSingle">
          <p className="lead">{T.intro}</p>
          <section>
            <h2>{T.whenNeededTitle}</h2>
            {paragraphs(T.whenNeededParagraphs)}
            <ul>{T.whenNeededPoints.map((p) => <li key={p}>{p}</li>)}</ul>
          </section>
          <section><h2>{T.procedureTitle}</h2>{paragraphs(T.procedureParagraphs)}</section>
          <section><h2>{T.equipmentTitle}</h2>{paragraphs(T.equipmentParagraphs)}</section>
          <section><h2>{T.costsTitle}</h2>{paragraphs(T.costsParagraphs)}</section>
          <Image src={T.images[1].src} alt={T.images[1].alt} width={1334} height={1000} sizes="(max-width: 900px) 92vw, 720px" loading="lazy" />
        </div>
        <section className="block">
          <h2>Häufige Fragen</h2>
          <div className="faqGrid">{T.faqs.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}</div>
        </section>
        <BookingBox />
        <section className="block">
          <h2>Weitere Leistungen</h2>
          <ul className="linkList" role="list">
            {getServices(T.relatedSlugs).map((s) => <li key={s.slug}><Link href={s.href}>{s.title}</Link><span>{s.text}</span></li>)}
          </ul>
        </section>
      </div>
    </main>
  );
}
