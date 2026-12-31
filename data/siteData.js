/* ══════════════════════════════════════════════
   Practice details, menu and partners: the one source for the whole site
   ══════════════════════════════════════════════ */

const HOURS = 'Mo, Di, Do, Sa 09:00–13:00 und 14:00–18:00';
const CLOSED = 'Mi, Fr, So geschlossen';
const HOURS_NOTE = 'Sprechstunde nur mit Termin';

export const SITE = {
  name: 'Hausarztpraxis Dübendorf',
  url: 'https://hausarztpraxis-duebendorf.ch',
  bookingUrl: 'https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking',
  phone: '044 820 10 20',
  phoneTel: '+41448201020',
  email: 'praxis-duebendorf@hin.ch',
  address: 'Leepüntstrasse 5, 8600 Dübendorf',
  addressStreet: 'Leepüntstrasse 5',
  addressCity: '8600 Dübendorf',
  hours: HOURS,
  closed: CLOSED,
  hoursNote: HOURS_NOTE,
  hoursFull: `${HOURS} · ${CLOSED} · ${HOURS_NOTE}`,
  facebook: 'https://www.facebook.com/people/Praxen-Jerumed/61561645107988/',
  instagram: 'https://www.instagram.com/praxenjerumed/',
  googleBusiness: 'https://g.page/r/CdnpPlaLy_cNEBM/review',
  mapEmbed: 'https://maps.google.com/maps?q=Leep%C3%BCntstrasse%205%2C%208600%20D%C3%BCbendorf&z=16&ie=UTF8&output=embed',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Leep%C3%BCntstrasse%205%2C%208600%20D%C3%BCbendorf',
  logoUrl: '/images/logo.webp',
};

/* The week in the hero. "day" is the English name for JSON-LD and for finding today. */
export const OPENING = [['09:00', '13:00'], ['14:00', '18:00']];
export const WEEK = [
  { short: 'Mo', name: 'Montag', day: 'Monday', open: true },
  { short: 'Di', name: 'Dienstag', day: 'Tuesday', open: true },
  { short: 'Mi', name: 'Mittwoch', day: 'Wednesday', open: false },
  { short: 'Do', name: 'Donnerstag', day: 'Thursday', open: true },
  { short: 'Fr', name: 'Freitag', day: 'Friday', open: false },
  { short: 'Sa', name: 'Samstag', day: 'Saturday', open: true },
  { short: 'So', name: 'Sonntag', day: 'Sunday', open: false },
];

/* Absolute links, so the menu also works from the inner pages */
export const NAV_LINKS = [
  { label: 'Leistungen', href: '/leistungen' },
  { label: 'Über uns', href: '/#about' },
  { label: 'Team', href: '/#team' },
  { label: 'Ratgeber', href: '/ratgeber' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Kontakt', href: '/#contact' },
];

/* Pages for places and topics, linked in the footer */
export const LOCAL_LINKS = [
  { label: 'Neue Patientinnen und Patienten', href: '/hausarzt-duebendorf' },
  { label: 'Hausarzt für Stettbach', href: '/hausarzt-stettbach' },
  { label: 'Check-up oder Fahreignung', href: '/check-up-fahreignung-duebendorf' },
  { label: 'Weitere Untersuchungen', href: '/leistungen/weitere-untersuchungen' },
  { label: 'Regenerative Medizin & Longevity', href: '/#naturmedizin' },
];

export const FOOTER_PARTNERS = [
  { label: 'Praxen Jerumed', link: 'https://praxen-jerumed.ch/de' },
  { label: 'Hausarztpraxis Zürich-Altstetten', link: 'https://praxis-altstetten.ch/' },
  { label: 'Hausarztpraxis am Seefeld', link: 'https://www.praxis-seefeld.ch/' },
  { label: 'Hausarztpraxis Winterthur', link: 'https://hausarztpraxis-winterthur.ch/' },
  { label: 'Praxis Felsenau', link: 'https://praxis-felsenau.ch/' },
  { label: 'Ästhetische Medizin', link: 'https://www.med-esthec.ch/' },
  { label: 'Jerumed Shop', link: 'https://jerumed.com/' },
  { label: 'Labor Team', link: 'https://www.laborteam.ch/' },
];

export const NATURMEDIZIN = [
  { title: "Vitamin-C-Hochdosis IV", desc: "Stärkt das Immunsystem, wirkt antioxidativ und unterstützt bei Infektanfälligkeit und chronischer Erschöpfung.", price: "ab CHF 250" },
  { title: "NAD+ Infusion", desc: "Das «Anti-Aging-Molekül» fördert die zelluläre Energieproduktion und ist hocheffektiv bei chronischer Müdigkeit.", price: "ab CHF 450" },
  { title: "Glutathion-Infusion", desc: "Das stärkste körpereigene Antioxidans zur Entgiftung und zum Schutz vor oxidativem Stress.", price: "ab CHF 280" },
  { title: "Eisen-Infusion", desc: "Schnelle Behandlung von Eisenmangel — eine der häufigsten Ursachen für ständige Müdigkeit und Erschöpfung.", price: "ab CHF 200" },
  { title: "Aminosäuren-Infusion", desc: "Bausteine für Muskeln und Geist.", price: "ab CHF 220" },
  { title: "Vitamin-Shots (B12, D3)", desc: "Schnelle intramuskuläre Versorgung mit essenziellen Vitaminen gegen Müdigkeit und Antriebslosigkeit.", price: "ab CHF 50" },
  { title: "Ozon-Eigenbluttherapie", desc: "Verbessert die Sauerstoffversorgung der Zellen und aktiviert gezielt das Immunsystem.", price: "ab CHF 180" },
  { title: "PRP-Eigenbluttherapie", desc: "Plättchenreiches Plasma zur natürlichen Geweberegeneration bei Gelenk- und Hautproblemen.", price: "ab CHF 350" },
  { title: "Peptidtherapie", desc: "Spezifische Aminosäureketten zur Unterstützung von Heilungsprozessen und Anti-Aging.", price: "ab CHF 300" },
  { title: "PEMF-Therapie", desc: "Pulsierende Magnetfeldtherapie zur Verbesserung der Mikrozirkulation und Zellregeneration.", price: "ab CHF 100" },
  { title: "Mikronährstofftherapie", desc: "Gezielte, laborbasierte Supplementierung zum Ausgleich von Defiziten und Stoffwechseloptimierung.", price: "ab CHF 150" },
  { title: "Stressmedizin & Burnout", desc: "Ganzheitliche Konzepte zur Cortisol-Regulation und Behandlung von Erschöpfungszuständen.", price: "ab CHF 200" },
  { title: "Long-Covid-Therapie", desc: "Spezialprogramm bei Post-Covid-Fatigue, Atembeschwerden und anhaltender Erschöpfung.", price: "ab CHF 300" },
  { title: "Hormonoptimierung", desc: "Diagnostik und Ausgleich hormoneller Dysbalancen mit bioidentischen Hormonen.", price: "ab CHF 350" }
];
