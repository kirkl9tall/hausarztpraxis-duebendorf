/* The clinic for JSON-LD. Every page points to this one @id. */
import { SITE, WEEK, OPENING } from './siteData';
import { TEAM } from './team';

export const CLINIC_ID = `${SITE.url}/#clinic`;
export const doctorId = (slug) => `${SITE.url}/team/${slug}#person`;

/* Short version, used as provider or employer on the inner pages */
export const CLINIC = {
  '@type': 'MedicalClinic',
  '@id': CLINIC_ID,
  name: SITE.name,
  url: SITE.url,
  telephone: '+41 44 820 10 20',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Leepüntstrasse 5',
    postalCode: '8600',
    addressLocality: 'Dübendorf',
    addressRegion: 'ZH',
    addressCountry: 'CH',
  },
};

/* Full version, homepage only */
export const CLINIC_FULL = {
  '@context': 'https://schema.org',
  ...CLINIC,
  email: SITE.email,
  logo: `${SITE.url}${SITE.logoUrl}`,
  image: `${SITE.url}/og-image.jpg`,
  medicalSpecialty: 'https://schema.org/PrimaryCare',
  geo: { '@type': 'GeoCoordinates', latitude: 47.3969, longitude: 8.6183 },
  hasMap: SITE.mapsLink,
  openingHoursSpecification: OPENING.map(([opens, closes]) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: WEEK.filter((d) => d.open).map((d) => d.day),
    opens,
    closes,
  })),
  knowsLanguage: ['de', 'en', 'ar', 'fr', 'es', 'ro'],
  employee: TEAM.map((d) => ({
    '@type': 'Person',
    '@id': doctorId(d.slug),
    name: d.name,
    jobTitle: d.role,
    url: `${SITE.url}/team/${d.slug}`,
  })),
  sameAs: [SITE.facebook, SITE.instagram],
};

/* items: [name, path] from the homepage to the current page */
export const breadcrumb = (...items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  '@id': `${SITE.url}${items[items.length - 1][1]}#breadcrumb`,
  itemListElement: [['Startseite', ''], ...items].map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${SITE.url}${path}`,
  })),
});
