import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { getService } from '@/data/services';
import { pageMeta } from '@/data/pageMeta';
import OverviewPage from '@/components/OverviewPage';

const PATH = '/leistungen/urologie';

export const metadata = pageMeta({
  title: 'Harnwegsinfekt in Dübendorf',
  description: 'Harnwegsinfekt oder andere Beschwerden? Abklärung beim Hausarzt in Dübendorf, Urinuntersuchung und Überweisung an den Facharzt. Nur mit Termin.',
  path: PATH,
});

/* What the family doctors do, with the approved texts */
export default function Page() {
  return (
    <OverviewPage
      title="Harnwegsinfekt und urologische Beschwerden in Dübendorf"
      intro="Wir sind Ihre erste Anlaufstelle. Braucht es eine Fachärztin oder einen Facharzt für Urologie, überweisen wir Sie."
      path={PATH}
      crumbs={[['Leistungen', '/leistungen'], ['Urologische Beschwerden', PATH]]}
      back={['Alle Leistungen', '/leistungen']}
      sections={[
        { heading: 'Akute Beschwerden', text: getService('akutsprechstunde').text, link: ['Zur Akutsprechstunde', '/leistungen/akutsprechstunde'] },
        { heading: 'Untersuchung im Praxislabor', text: getService('labor').text, link: ['Zum Praxislabor', '/leistungen/labor'] },
        { heading: 'Überweisung', text: SERVICE_TEXTS['ueberweisung-koordination'].sections.find((s) => s.heading === 'Ablauf').text, link: ['Überweisung & Koordination', '/leistungen#ueberweisung-koordination'] },
      ]}
    />
  );
}
