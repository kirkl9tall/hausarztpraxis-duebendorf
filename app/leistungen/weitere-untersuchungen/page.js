import { SERVICE_GROUPS } from '@/data/services';
import { homeAnswer } from '@/data/homeFaq';
import { pageMeta } from '@/data/pageMeta';
import OverviewPage from '@/components/OverviewPage';

const PATH = '/leistungen/weitere-untersuchungen';
const group = SERVICE_GROUPS.find((g) => g.title === 'Untersuchungen in der Praxis');

export const metadata = pageMeta({
  title: 'Untersuchungen in Dübendorf',
  description: 'Welche Untersuchungen in der Praxis in Dübendorf möglich sind: Praxislabor, EKG, Lungenfunktion und Röntgen-Zuweisung. Sprechstunde nur mit Termin.',
  path: PATH,
});

export default function Page() {
  return (
    <OverviewPage
      title="Weitere Untersuchungen in Dübendorf"
      intro={homeAnswer('Welche Untersuchungen machen Sie direkt in der Praxis?')}
      path={PATH}
      crumbs={[['Leistungen', '/leistungen'], ['Weitere Untersuchungen', PATH]]}
      back={['Alle Leistungen', '/leistungen']}
      photo={{ src: '/images/services/labor-blutproben.webp', alt: 'Blutprobe in den Händen, dahinter weitere Probenröhrchen' }}
      sections={group.services.map((s) => ({ heading: s.title, text: s.text, link: [`Mehr zu ${s.title}`, s.href] }))}
    />
  );
}
