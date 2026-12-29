import { SERVICE_TEXTS } from '@/data/serviceTexts';
import { pageMeta } from '@/data/pageMeta';
import OverviewPage from '@/components/OverviewPage';

const PATH = '/check-up-fahreignung-duebendorf';
const first = (slug) => SERVICE_TEXTS[slug].sections.find((s) => s.heading === 'Was ist das?').text;
const cost = (slug) => SERVICE_TEXTS[slug].sections.find((s) => s.heading === 'Kosten').text;

export const metadata = pageMeta({
  longTitle: 'Check-up oder Fahreignung in Dübendorf: Was brauche ich?',
  description: 'Vorsorge-Check-up oder Fahreignung für das Strassenverkehrsamt? Der Unterschied und die Kosten, erklärt von der Praxis in Dübendorf. Nur mit Termin.',
  path: PATH,
});

export default function Page() {
  return (
    <OverviewPage
      title="Check-up oder Fahreignung in Dübendorf"
      intro="Der Check-up ist für Ihre Gesundheit, die Fahreignung für das Strassenverkehrsamt. Es sind zwei verschiedene Termine."
      path={PATH}
      photo={{ src: '/images/services/verkehrsmedizin-autofahrer.webp', alt: 'Person am Steuer eines Fahrzeugs' }}
      sections={[
        { heading: 'Vorsorge & Check-up', text: first('check-ups'), link: ['Zu Vorsorge & Check-up', '/leistungen/check-ups'] },
        { heading: 'Verkehrsmedizin', text: first('verkehrsmedizin'), link: ['Zur Verkehrsmedizin', '/verkehrsmedizin'] },
        { heading: 'Was kostet der Check-up?', text: cost('check-ups') },
        { heading: 'Was kostet die Fahreignung?', text: cost('verkehrsmedizin') },
      ]}
    />
  );
}
