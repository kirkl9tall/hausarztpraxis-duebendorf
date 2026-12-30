import Image from 'next/image';
import Link from 'next/link';
import { TEAM } from '@/data/team';
import { breadcrumb } from '@/data/clinicSchema';
import { pageMeta } from '@/data/pageMeta';
import JsonLd from '@/components/JsonLd';
import PageHead from '@/components/PageHead';
import BookingBox from '@/components/BookingBox';
import GroupTeam from '@/components/GroupTeam';

export const metadata = pageMeta({
  title: 'Ärzte in Dübendorf',
  description: 'Awad Abuawad und Saskia Rodriguez, Ihre Hausärzte in Dübendorf. Deutsch, Englisch, Arabisch, Französisch, Spanisch, Rumänisch. Nur mit Termin.',
  path: '/team',
});

export default function TeamPage() {
  return (
    <main id="main" tabIndex={-1}>
      <JsonLd data={breadcrumb(['Team', '/team'])} />
      <PageHead back={['Startseite', '/']} title="Ihre Ärzte in Dübendorf" text="Je nach Ärztin oder Arzt sprechen wir Deutsch, Englisch, Arabisch, Französisch, Spanisch und Rumänisch." />
      <div className="wrap page">
        <ul className="teamList" role="list">
          {TEAM.map((d) => (
            <li key={d.slug}>
              <div className="teamPhoto"><Image src={d.photo} alt={d.name} fill priority sizes="(max-width: 700px) 60vw, 320px" /></div>
              <div>
                <h2><Link href={`/team/${d.slug}`}>{d.name}</Link></h2>
                <p className="teamRole">{d.role}</p>
                <p>{d.bio}</p>
              </div>
            </li>
          ))}
        </ul>
        <GroupTeam />
        <BookingBox />
      </div>
    </main>
  );
}
