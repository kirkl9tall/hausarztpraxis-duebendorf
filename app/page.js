import Image from 'next/image';
import Link from 'next/link';
import { SITE } from '@/data/siteData';
import { SERVICES_INTRO } from '@/data/services';
import { ARTICLES } from '@/data/articles';
import { HOME_FAQ } from '@/data/homeFaq';
import { TEAM } from '@/data/team';
import { GROUP_TEAM } from '@/data/groupTeam';
import { CLINIC_FULL, CLINIC_ID } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import HeroSection from '@/components/HeroSection';
import ServiceIndex from '@/components/ServiceIndex';
import ArticleTile from '@/components/ArticleTile';
import LongevityIsland from '@/components/LongevityIsland';
import FaqList from '@/components/FaqList';
import MapEmbed from '@/components/MapEmbed';
import WeekStrip from '@/components/WeekStrip';
import { PhoneIcon, CalendarIcon, ArrowRightIcon, StarIcon } from '@/components/Icons';
import DoctorIcon from '@/components/DoctorIcon';
import TeamFocus from '@/components/TeamFocus';

/* The doctors of this practice first, then the colleagues of the other Praxen Jerumed */
const WHOLE_TEAM = [
  ...TEAM.map((d) => ({ ...d, href: `/team/${d.slug}`, places: 'Dübendorf' })),
  ...GROUP_TEAM.map((d) => ({ ...d, href: d.url })),
];

export const metadata = pageMeta({
  title: 'Hausarzt in Dübendorf',
  description: 'Hausarztpraxis Dübendorf, Leepüntstrasse 5: Akutsprechstunde, Labor, EKG, Check-up und Impfungen. Auch samstags offen, Sprechstunde nur mit Termin.',
  path: '',
});

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  inLanguage: 'de-CH',
  publisher: { '@id': CLINIC_ID },
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${SITE.url}/#faq`,
  mainEntity: HOME_FAQ.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const newTab = { target: '_blank', rel: 'noopener noreferrer' };

export default function HomePage() {
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={CLINIC_FULL} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={faqSchema} />

      <HeroSection />

      <section id="about" className="about">
        <div className="wrap">
          <div className="aboutPhoto">
            <Image src="/images/praxis/aerztin-im-gespraech-mit-patient.webp" alt="Ärztin bespricht Unterlagen mit einem Patienten am Tisch" fill loading="lazy" sizes="(max-width: 1000px) 92vw, 840px" />
          </div>
          <div className="aboutText">
            <h2>Labor, EKG und Medikamente an einem Ort</h2>
            <p>Suchen Sie einen Arzt in Dübendorf? In unserer Arztpraxis an der Leepüntstrasse 5 betreuen wir Patientinnen und Patienten jeden Alters. Blut und Urin untersuchen wir im eigenen Praxislabor, EKG und Lungenfunktionstest machen wir vor Ort.</p>
            <p>Verordnete Medikamente erhalten Sie in der Regel direkt aus unserer Praxisapotheke. Braucht es eine Fachärztin, einen Facharzt oder ein Spital, melden wir Sie an und besprechen die Resultate mit Ihnen.</p>
            <p>Je nach Ärztin oder Arzt sprechen wir Deutsch, Englisch, Arabisch, Französisch, Spanisch und Rumänisch.</p>
            <Link href="/hausarzt-duebendorf" className="textLink">Neu in Dübendorf? So werden Sie Patientin oder Patient</Link>
          </div>
        </div>
      </section>

      <section id="services" className="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="sectionHead">
            <h2 id="services-title">Unsere Leistungen</h2>
            <p>{SERVICES_INTRO}</p>
          </div>
          <ServiceIndex />
          <Link href="/leistungen" className="btn btnOutline">Alle Leistungen im Detail <ArrowRightIcon /></Link>
        </div>
      </section>

      <LongevityIsland />

      <section className="partner" aria-labelledby="partner-title">
        <div className="wrap">
          <div className="partnerCard">
            <Image src="/images/medesthec-logo.webp" alt="Med-Esthec" width={132} height={132} sizes="132px" loading="lazy" />
            <div>
              <h2 id="partner-title">Partnerschaft für Ästhetische Medizin</h2>
              <p>Für ästhetische Behandlungen arbeiten wir mit Med-Esthec zusammen.</p>
            </div>
            <a href="https://www.med-esthec.ch/" target="_blank" rel="noopener noreferrer" className="btn">Zu Med-Esthec</a>
          </div>
        </div>
      </section>

      <section id="team" className="team" aria-labelledby="team-title">
        <div className="wrap">
          <div className="sectionHead">
            <h2 id="team-title">Unser Ärzteteam in Dübendorf und den Praxen Jerumed</h2>
            <p>Bei jeder Person steht, wo ihre Sprechstunde stattfindet.</p>
            <Link href="/team" className="textLink">Unser Team kennenlernen</Link>
          </div>
          <TeamFocus />
          <ul className="teamWindows teamAll" role="list">
            {WHOLE_TEAM.map((d) => (
              <li key={d.href}>
                <div className="teamPhoto">{d.photo ? <Image src={d.photo} alt={d.name} fill loading="lazy" sizes="(max-width: 640px) 46vw, 260px" /> : <span className="teamIcon"><DoctorIcon /></span>}</div>
                <h3><Link href={d.href} {...(d.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{d.name}</Link></h3>
                {d.role && <p>{d.role}</p>}
                {d.languages && <p>{d.languages}</p>}
                <p className="teamPlace">Sprechstunde in: {d.places}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="homeBlog" aria-labelledby="home-blog-title">
        <div className="wrap">
          <div className="sectionHead">
            <h2 id="home-blog-title">Aus unserem Ratgeber</h2>
            <Link href="/ratgeber" className="textLink">Alle Beiträge lesen</Link>
          </div>
          <div className="tiles">
            {ARTICLES.slice(0, 3).map((a) => <ArticleTile key={a.slug} article={a} Heading="h3" />)}
          </div>
        </div>
      </section>

      <section id="faq" className="faq" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="sectionHead"><h2 id="faq-title">Häufige Fragen</h2></div>
          <FaqList items={HOME_FAQ} />
          <div className="btnRow">
            <a href={SITE.bookingUrl} {...newTab} className="btn btnPrimary"><CalendarIcon /> Termin buchen</a>
            <a href={`tel:${SITE.phoneTel}`} className="btn btnOutline"><PhoneIcon /> {SITE.phone}</a>
          </div>
        </div>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="contactText">
            <h2 id="contact-title">So erreichen Sie uns</h2>
            <dl>
              <div><dt>Adresse</dt><dd><a href={SITE.mapsLink} {...newTab}>{SITE.address}</a></dd></div>
              <div><dt>Telefon</dt><dd><a href={`tel:${SITE.phoneTel}`}>{SITE.phone}</a></dd></div>
              <div><dt>E-Mail</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
              <div><dt>Öffnungszeiten</dt><dd>{SITE.hours}<br />{SITE.closed}<br />{SITE.hoursNote}</dd></div>
            </dl>
            <WeekStrip />
            <div className="btnRow">
              <a href={SITE.bookingUrl} {...newTab} className="btn btnPrimary"><CalendarIcon /> Termin buchen</a>
              <a href={SITE.googleBusiness} {...newTab} className="btn btnOutline"><StarIcon /> Bewerten Sie uns auf Google</a>
            </div>
          </div>
          <MapEmbed src={SITE.mapEmbed} link={SITE.mapsLink}>
            <strong>{SITE.name}</strong><br />{SITE.address}
          </MapEmbed>
        </div>
      </section>
    </main>
  );
}
