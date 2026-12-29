import { homeAnswer } from '@/data/homeFaq';
import { TEAM } from '@/data/team';
import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { pageMeta } from '@/data/pageMeta';
import OverviewPage from '@/components/OverviewPage';
import DoctorLinks from '@/components/DoctorLinks';

const PATH = '/hausarzt-duebendorf';

export const metadata = pageMeta({
  title: 'Neue Patienten Dübendorf',
  description: 'Neuer Hausarzt in Dübendorf gesucht? Wir nehmen Patientinnen und Patienten jeden Alters auf. So läuft der erste Besuch ab, Sprechstunde nur mit Termin.',
  path: PATH,
});

export default function Page() {
  return (
    <OverviewPage
      title="Neuen Hausarzt in Dübendorf finden"
      intro={homeAnswer('Nehmen Sie neue Patientinnen und Patienten auf?').replace(/^Ja\. /, '')}
      path={PATH}
      photo={{ src: '/images/praxis/wartezimmer.webp', alt: 'Wartezimmer der Hausarztpraxis Dübendorf' }}
      sections={[
        { heading: 'Erster Termin: Was bringe ich mit?', text: homeAnswer('Was muss ich zum ersten Termin mitbringen?'), link: ['So bereiten Sie den ersten Termin vor', '/ratgeber/erster-termin-vorbereiten'] },
        { heading: 'So läuft die erste Untersuchung ab', text: SERVICE_TEXTS['allgemeine-untersuchung'].sections.find((s) => s.heading === 'Ablauf').text },
        { heading: 'Krankenkasse und Versicherungsmodell', text: homeAnswer('Welche Krankenkassen und Versicherungsmodelle akzeptieren Sie?') },
        { heading: 'Ehemalige Praxis Dr. med. Michael Koller', text: 'Unsere Praxis befindet sich am Standort der ehemaligen Praxis von Dr. med. Michael Koller an der Leepüntstrasse 5.' },
      ]}
    >
      <section className="block"><h2>Ihre Ärzte</h2><DoctorLinks doctors={TEAM} /></section>
    </OverviewPage>
  );
}
