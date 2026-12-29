/* Articles and news of /ratgeber. The answers are read from the approved texts (serviceTexts.js,
   homeFaq.js) and never retyped, so an article cannot contradict a service page. Only headings and
   intros are written here, without medical claims. New medical text needs a doctor's approval first.
   Order: the first article is the large one. Add date: 'YYYY-MM-DD' when an article goes online;
   without it no date is shown.
   Import this file in server components only. */
import { SITE } from './siteData';
import { SERVICE_TEXTS } from './serviceTexts';
import { homeAnswer } from './homeFaq';

const found = (value, where) => {
  if (!value) throw new Error(`Approved text not found: ${where}`);
  return value;
};
const section = (slug, heading) =>
  found(SERVICE_TEXTS[slug].sections.find((s) => s.heading === heading), `${slug} / ${heading}`);
const text = (slug, heading) => found(section(slug, heading).text, `${slug} / ${heading}`);
const answer = (slug, q) =>
  found(SERVICE_TEXTS[slug].faqs.find((f) => f.q === q)?.a, `${slug} / ${q}`);

export const TOPICS = {
  praxis: 'Termin & Praxis',
  beschwerden: 'Beschwerden',
  kontrollen: 'Kontrollen & Vorsorge',
};

export const ARTICLES = [
  {
    slug: 'samstag-zum-hausarzt',
    serviceSlug: 'akutsprechstunde',
    img: '/images/services/aerztliches-gespraech.webp',
    imgAlt: 'Gespräch am Tisch, eine Hand liegt auf dem Unterarm',
    topic: 'praxis',
    title: 'Am Samstag zum Hausarzt: So geht es in Dübendorf',
    metaTitle: 'Hausarzt am Samstag',
    metaDesc: 'Samstags zum Hausarzt in Dübendorf: Wann die Praxis offen ist, wie Sie einen Termin erhalten und wer hilft, wenn sie zu ist. Sprechstunde nur mit Termin.',
    intro: 'Unter der Woche keine Zeit? Was am Samstag möglich ist und wer hilft, wenn die Praxis geschlossen ist.',
    sections: [
      { heading: 'Wann ist die Praxis am Samstag offen?', text: homeAnswer('Haben Sie auch am Samstag Sprechstunde?') },
      { heading: 'Brauche ich auch am Samstag einen Termin?', text: homeAnswer('Brauche ich für jeden Besuch einen Termin?') },
      { heading: 'Was mache ich, wenn ich plötzlich krank bin?', text: homeAnswer('Ich bin plötzlich krank. Bekomme ich kurzfristig einen Termin?') },
      { heading: 'Welche Untersuchungen sind direkt in der Praxis möglich?', text: homeAnswer('Welche Untersuchungen machen Sie direkt in der Praxis?') },
      { heading: 'Wer hilft, wenn die Praxis geschlossen ist?', text: homeAnswer('Die Praxis ist am Mittwoch und Freitag geschlossen. Wohin kann ich mich wenden?'), urgent: true },
    ],
  },
  {
    slug: 'post-vom-strassenverkehrsamt',
    serviceSlug: 'verkehrsmedizin',
    topic: 'kontrollen',
    title: 'Post vom Strassenverkehrsamt: Welche Stufe gilt für mich?',
    metaTitle: 'Post vom Strassenverkehrsamt',
    metaDesc: 'Stufe 1, 2 oder 3? Welche verkehrsmedizinische Untersuchung Sie brauchen, was Sie mitbringen und wer bezahlt. In Dübendorf, nur mit Termin.',
    intro: 'Ab 75 Jahren, für Berufschauffeure oder auf Anordnung: Das bedeuten die drei Stufen.',
    sections: [
      { heading: 'Warum bekomme ich dieses Schreiben?', text: text('verkehrsmedizin', 'Was ist das?') },
      { heading: 'Welche Stufe gilt für mich?', items: section('verkehrsmedizin', 'Unsere Untersuchungen').items },
      { heading: 'Was wird untersucht?', text: text('verkehrsmedizin', 'Ablauf') },
      { heading: 'Was bringe ich mit?', text: text('verkehrsmedizin', 'Mitbringen') },
      { heading: 'Wer bezahlt die Untersuchung?', text: text('verkehrsmedizin', 'Kosten') },
    ],
  },
  {
    slug: 'muede-erschoepft-eisenmangel',
    serviceSlug: 'mineralmangel',
    topic: 'beschwerden',
    title: 'Müde und erschöpft: Kann es Eisenmangel sein?',
    metaTitle: 'Müde? Eisenmangel erkennen',
    metaDesc: 'Woran Sie einen Eisenmangel erkennen, was das Labor misst und wann Tabletten genügen. Ratgeber der Praxis in Dübendorf, Sprechstunde nur mit Termin.',
    intro: 'Von den ersten Zeichen über die Blutuntersuchung bis zur Behandlung.',
    sections: [
      { heading: 'Welche Zeichen hat ein Eisenmangel?', text: text('mineralmangel', 'Was ist das?') },
      { heading: 'Wie wird Eisenmangel abgeklärt und behandelt?', text: text('mineralmangel', 'Ablauf') },
      { heading: 'Braucht es immer eine Infusion?', text: answer('mineralmangel', 'Brauche ich bei Eisenmangel immer eine Infusion?') },
      { heading: 'Wie lange dauert die Eiseninfusion?', text: answer('mineralmangel', 'Wie lange dauert die Eiseninfusion?') },
      { heading: 'Bezahlt die Krankenkasse die Behandlung?', text: answer('mineralmangel', 'Bezahlt die Krankenkasse die Eiseninfusion?') },
    ],
  },
  {
    slug: 'blutdruck-diabetes-blutfette-kontrolle',
    serviceSlug: 'chronische-krankheiten',
    topic: 'kontrollen',
    title: 'Blutdruck, Diabetes, Blutfette: Was bei der Kontrolle passiert',
    metaTitle: 'Blutdruck & Diabetes-Kontrolle',
    metaDesc: 'Welche Werte bei Bluthochdruck, Diabetes und erhöhten Blutfetten kontrolliert werden und warum. Hausarztpraxis in Dübendorf, nur mit Termin.',
    intro: 'Warum regelmässige Kontrollen wichtig sind und welche Werte wir dabei messen.',
    sections: [
      { heading: 'Welche Krankheiten brauchen regelmässige Kontrollen?', text: text('chronische-krankheiten', 'Was ist das?') },
      { heading: 'Was wird bei der Kontrolle gemessen?', text: text('chronische-krankheiten', 'Ablauf') },
      { heading: 'Muss ich für die Blutentnahme nüchtern sein?', text: answer('labor', 'Muss ich für die Blutentnahme nüchtern sein?') },
      { heading: 'Warum immer in dieselbe Praxis?', text: text('chronische-krankheiten', 'Ihr Vorteil') },
      { heading: 'Wer bezahlt die Kontrollen?', text: text('chronische-krankheiten', 'Kosten') },
    ],
  },
  {
    slug: 'erster-termin-vorbereiten',
    serviceSlug: 'allgemeine-untersuchung',
    topic: 'praxis',
    title: 'Neu in der Praxis: So bereiten Sie den ersten Termin vor',
    metaTitle: 'Erster Termin beim Hausarzt',
    metaDesc: 'Neu in Dübendorf oder neu bei uns? Was Sie zum ersten Termin beim Hausarzt mitbringen, wie er abläuft und was er kostet. Sprechstunde nur mit Termin.',
    intro: 'Was Sie einpacken, was wir untersuchen und was Sie vorher mit der Krankenkasse klären.',
    sections: [
      { heading: 'Nehmen Sie neue Patientinnen und Patienten auf?', text: homeAnswer('Nehmen Sie neue Patientinnen und Patienten auf?') },
      { heading: 'Was bringe ich zum ersten Termin mit?', text: homeAnswer('Was muss ich zum ersten Termin mitbringen?') },
      { heading: 'Was passiert bei der Untersuchung?', text: text('allgemeine-untersuchung', 'Ablauf') },
      { heading: 'Was kläre ich vorher mit der Krankenkasse?', text: homeAnswer('Welche Krankenkassen und Versicherungsmodelle akzeptieren Sie?') },
      { heading: 'Welche Sprachen sprechen Sie?', text: homeAnswer('Welche Sprachen sprechen Sie?') },
    ],
  },
  {
    slug: 'braucht-es-ein-roentgenbild',
    serviceSlug: 'roentgenuntersuchung',
    topic: 'beschwerden',
    title: 'Gestürzt oder Rückenschmerzen: Braucht es ein Röntgenbild?',
    metaTitle: 'Braucht es ein Röntgenbild?',
    metaDesc: 'Wann ein Röntgenbild sinnvoll ist, wie die Zuweisung an die Radiologie läuft und wer das Resultat bespricht. Praxis in Dübendorf, nur mit Termin.',
    intro: 'Oft geht es ohne. Wie wir entscheiden und wie die Zuweisung an die Radiologie läuft.',
    sections: [
      { heading: 'Wann ist ein Röntgenbild nötig?', text: text('roentgenuntersuchung', 'Was ist das?') },
      { heading: 'Wie komme ich zum Radiologie-Institut?', text: text('roentgenuntersuchung', 'Ablauf') },
      { heading: 'Was muss ich in der Schwangerschaft beachten?', text: answer('roentgenuntersuchung', 'Ich bin schwanger. Was muss ich beachten?') },
      { heading: 'Wer bespricht das Resultat mit mir?', text: text('roentgenuntersuchung', 'Danach') },
      { heading: 'Wer bezahlt das Röntgen?', text: text('roentgenuntersuchung', 'Kosten') },
    ],
  },
  {
    slug: 'arztzeugnis-und-rezept',
    serviceSlug: 'rezepte-zeugnisse-berichte',
    topic: 'praxis',
    title: 'Arztzeugnis und Dauerrezept: Wann Sie einen Termin brauchen',
    metaTitle: 'Arztzeugnis & Dauerrezept',
    metaDesc: 'Wann Sie ein Arztzeugnis erhalten, wie Sie ein Dauerrezept erneuern und was Berichte kosten. Hausarztpraxis in Dübendorf, Sprechstunde nur mit Termin.',
    intro: 'Zeugnis, Rezept, Bericht: Was nach einer Konsultation möglich ist und was sie kosten.',
    sections: [
      { heading: 'Welche Dokumente stellen Sie aus?', text: text('rezepte-zeugnisse-berichte', 'Was ist das?') },
      { heading: 'Wie erhalte ich ein Zeugnis oder ein Dauerrezept?', text: text('rezepte-zeugnisse-berichte', 'Ablauf') },
      { heading: 'Brauche ich eine Überweisung zur Fachärztin, zum Facharzt?', text: text('ueberweisung-koordination', 'Hausarztmodell') },
      { heading: 'Was kosten Rezepte, Zeugnisse und Berichte?', text: text('rezepte-zeugnisse-berichte', 'Kosten') },
    ],
  },
  {
    slug: 'medikamente-direkt-in-der-praxis',
    serviceSlug: 'hauseigene-apotheke',
    topic: 'praxis',
    title: 'Medikamente direkt in der Praxis: So funktioniert es',
    metaTitle: 'Medikamente aus der Praxis',
    metaDesc: 'Verordnete Medikamente gleich mitnehmen: wie die Praxisapotheke in Dübendorf funktioniert und wie abgerechnet wird. Sprechstunde nur mit Termin.',
    intro: 'Krank und kein zweiter Weg: wie Sie Ihr Medikament nach der Konsultation erhalten.',
    sections: [
      { heading: 'Was ist eine Praxisapotheke?', text: text('hauseigene-apotheke', 'Was ist das?') },
      { heading: 'Was passiert, wenn ein Medikament fehlt?', text: text('hauseigene-apotheke', 'Ablauf') },
      { heading: 'Wer bezahlt die Medikamente?', text: text('hauseigene-apotheke', 'Kosten') },
    ],
  },
];

export const getArticle = (slug) => ARTICLES.find((a) => a.slug === slug);
export const articlesFor = (serviceSlug) => ARTICLES.filter((a) => a.serviceSlug === serviceSlug);

/* "Aktuelles" on /ratgeber. To add news: put a new entry at the top, with date: 'YYYY-MM-DD'
   when the date is confirmed. Only confirmed facts. */
export const NEWS = [
  { title: 'Samstag offen', text: homeAnswer('Haben Sie auch am Samstag Sprechstunde?').replace(/^Ja\. /, ''), href: '/ratgeber/samstag-zum-hausarzt', link: 'Samstag beim Hausarzt' },
  { title: 'Neue Patientinnen und Patienten', text: homeAnswer('Nehmen Sie neue Patientinnen und Patienten auf?').replace(/^Ja\. /, ''), href: SITE.bookingUrl, link: 'Termin online buchen' },
  { title: 'Neuer Tarif TARDOC', text: `Seit dem 1. Januar 2026 gilt der Tarif TARDOC. ${homeAnswer('Was kostet eine Konsultation?')}`, href: '/#faq', link: 'Fragen zu Kosten und Krankenkasse' },
];
