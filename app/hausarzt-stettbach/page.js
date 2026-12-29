import { homeAnswer } from '@/data/homeFaq';
import { pageMeta } from '@/data/pageMeta';
import OverviewPage from '@/components/OverviewPage';

const PATH = '/hausarzt-stettbach';

export const metadata = pageMeta({
  title: 'Hausarzt für Stettbach',
  description: 'Hausarzt für Stettbach: Die Hausarztpraxis an der Leepüntstrasse 5 in Dübendorf ist auch am Samstag offen. Sprechstunde nur mit Termin.',
  path: PATH,
});

export default function Page() {
  return (
    <OverviewPage
      title="Hausarzt für Stettbach"
      intro="Sie wohnen oder arbeiten in Stettbach? Unsere Praxis finden Sie an der Leepüntstrasse 5 in 8600 Dübendorf."
      path={PATH}
      sections={[
        { heading: 'Auch am Samstag', text: homeAnswer('Haben Sie auch am Samstag Sprechstunde?').replace(/^Ja\. /, ''), link: ['Samstag beim Hausarzt', '/ratgeber/samstag-zum-hausarzt'] },
        { heading: 'Plötzlich krank', text: homeAnswer('Ich bin plötzlich krank. Bekomme ich kurzfristig einen Termin?'), link: ['Zur Akutsprechstunde', '/leistungen/akutsprechstunde'] },
        { heading: 'Alles in einer Praxis', text: homeAnswer('Welche Untersuchungen machen Sie direkt in der Praxis?'), link: ['Alle Leistungen', '/leistungen'] },
        { heading: 'Medikamente gleich mitnehmen', text: homeAnswer('Kann ich meine Medikamente direkt in der Praxis beziehen?').replace(/^Ja\. /, ''), link: ['Zur Praxisapotheke', '/leistungen/hauseigene-apotheke'] },
      ]}
    />
  );
}
