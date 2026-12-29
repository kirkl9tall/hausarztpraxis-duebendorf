import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { TEAM, DOCTOR_FAQ } from '@/data/team';
import { getServices } from '@/data/services';
import { CLINIC, breadcrumb, doctorId } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import DoctorLinks from '@/components/DoctorLinks';
import BookingBox from '@/components/BookingBox';

export const dynamicParams = false;

export function generateStaticParams() {
  return TEAM.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doctor = TEAM.find((d) => d.slug === slug);
  if (!doctor) return {};
  return pageMeta({ title: doctor.title, description: doctor.metaDesc, path: `/team/${slug}`, type: 'profile' });
}

export default async function DoctorPage({ params }) {
  const { slug } = await params;
  const doctor = TEAM.find((d) => d.slug === slug);
  if (!doctor) notFound();

  const doctorSchema = {
    '@context': 'https://schema.org',
    '@type': ['Person', 'Physician'],
    '@id': doctorId(slug),
    name: doctor.name,
    jobTitle: doctor.role,
    description: doctor.bio,
    image: `${SITE.url}${doctor.photo}`,
    url: `${SITE.url}/team/${slug}`,
    worksFor: CLINIC,
    address: CLINIC.address,
    telephone: CLINIC.telephone,
    knowsLanguage: doctor.languages.split(', '),
  };

  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={doctorSchema} />
      <JsonLd data={breadcrumb(['Team', '/team'], [doctor.name, `/team/${slug}`])} />
      <PageHead back={['Unser Team', '/team']} title={doctor.name} text={`${doctor.role} in Dübendorf`} photo={{ src: doctor.photo, alt: doctor.name }} portrait />
      <div className="wrap page">
        <div className="prose proseSingle">
          <section><h2>Über {doctor.name}</h2><p>{doctor.bio}</p></section>
        </div>
        <section className="block">
          <h2>Leistungen</h2>
          <ul className="linkList" role="list">
            {getServices(doctor.serviceSlugs).map((s) => (
              <li key={s.slug}><Link href={s.href || `/leistungen#${s.slug}`}>{s.title}</Link><span>{s.text}</span></li>
            ))}
          </ul>
        </section>
        <section className="block">
          <h2>Häufige Fragen</h2>
          <div className="faqGrid">{DOCTOR_FAQ.map((f) => <div key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>)}</div>
        </section>
        <BookingBox />
        <section className="block">
          <h2>Auch in der Praxis</h2>
          <DoctorLinks doctors={TEAM.filter((d) => d.slug !== slug)} />
        </section>
      </div>
    </main>
  );
}
