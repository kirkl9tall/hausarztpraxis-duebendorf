/** Old addresses and their new one. Each goes there in a single step.
    ":rest*" also covers everything below the address. */
const MOVED = [
  // Verkehrsmedizin
  ['/verkehrsmed', '/verkehrsmedizin'],
  ['/verkeh', '/verkehrsmedizin'],
  ['/duebendorf/verkehrsmedizin', '/verkehrsmedizin'],
  ['/leistungen/verkehrsmedizin', '/verkehrsmedizin'],

  // Doctors
  ['/praxis-team/:rest*', '/team'],
  ['/team/dr-abuawad/:rest*', '/team/awad-abuawad'],
  ['/team/dr-rodriguez/:rest*', '/team/saskia-rodriguez'],
  ['/team/dr-fedi-farah/:rest*', '/team'],
  ['/team/dr-mariem/:rest*', '/team'],
  ['/doctor/dr-awad-abuawad/:rest*', '/team/awad-abuawad'],
  ['/doctor/dr-saskia-rodriguez/:rest*', '/team/saskia-rodriguez'],
  ['/doctor/dr-koller/:rest*', '/hausarzt-duebendorf'],
  ['/doctor/dr-michael-koller/:rest*', '/hausarzt-duebendorf'],
  ['/doctor/:rest*', '/team'],

  // Services
  ['/service/urologie/:rest*', '/leistungen/urologie'],
  ['/service/behandlung-von-erschoepfung-muedigkeit-v-a-bei-eisenmangel-eiseninfusion/:rest*', '/leistungen/mineralmangel'],
  ['/service/eiseninfusion/:rest*', '/leistungen/mineralmangel'],
  ['/service/naturmedizin/:rest*', '/leistungen/naturmedizin'],
  ['/service/:slug(notfallpraxis-walk-in|notfall|walk-in)/:rest*', '/leistungen/akutsprechstunde'],
  ['/service/:slug(fahreignung|check-up)/:rest*', '/check-up-fahreignung-duebendorf'],
  ['/service/:rest*', '/leistungen'],
  ['/leistungen/notfallpraxis-walk-in/:rest*', '/leistungen/akutsprechstunde'],
  ['/:slug(notfallpraxis-walk-in|notfall|walk-in)/:rest*', '/leistungen/akutsprechstunde'],
  ['/hauseigene-apotheke/:rest*', '/leistungen/hauseigene-apotheke'],
  ['/:slug(1-column-services|leistungen-alt|leistungen-unserer-praxis|unsere-leistungen)/:rest*', '/leistungen'],
  ['/:slug(fahreignung|fahreignung-duebendorf|check-up)/:rest*', '/check-up-fahreignung-duebendorf'],

  // Places
  ['/duebendorf/:rest*', '/hausarzt-duebendorf'],
  ['/stettbach/:rest*', '/hausarzt-stettbach'],

  // Parts of the homepage
  ['/home/:rest*', '/'],
  ['/:slug(kontakt|make-an-appointment|termin|termin-buchen)/:rest*', '/#contact'],
  ['/:slug(about|about-us|ueber-uns|galerie|gallery-item|Galerienartikel-Typ)/:rest*', '/#about'],
];

/* Photos that got a new name */
const MOVED_IMAGES = [
  ['/banner.webp', '/images/aerzteteam-mit-stethoskopen.webp'],
  ['/images/banner.webp', '/images/aerzteteam-mit-stethoskopen.webp'],
  ['/images/team/Dr.%20Awad.webp', '/images/team/awad-abuawad.webp'],
  ['/images/team/Dr.%20Saskia.webp', '/images/team/saskia-rodriguez.webp'],
  ['/images/services/Hauseigene%20Apotheke.webp', '/images/services/praxisapotheke-medikamente.webp'],
  ['/images/services/Naturmedizin.webp', '/images/services/naturheilmittel-flaeschchen.webp'],
  ['/images/services/Labor.webp', '/images/services/labor-blutproben.webp'],
  ['/images/services/Herzuntersuchung.webp', '/images/services/ekg-elektroden.webp'],
  ['/images/services/Lungenuntersuchungen.webp', '/images/services/lungen-abhoeren.webp'],
];
const RULES = [...MOVED, ...MOVED_IMAGES];

const HOST = 'https://hausarztpraxis-duebendorf.ch';
const WWW = [{ type: 'host', value: 'www.hausarztpraxis-duebendorf.ch' }];

/* Only what the site needs: Analytics (after consent) and the map (after a click) */
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data: https:",
  "connect-src 'self' https:",
  'frame-src https://maps.google.com https://www.google.com',
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const SECURITY_HEADERS = [
  { key: 'Content-Security-Policy', value: CSP },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'Cross-Origin-Resource-Policy', value: 'cross-origin' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  /* middleware.js removes the slash, so an old address with a slash also needs one step only */
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  images: { deviceSizes: [320, 420, 640, 768, 1024, 1200], imageSizes: [96, 128, 256, 384] },
  async headers() {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }];
  },
  async redirects() {
    return [
      ...RULES.map(([source, to]) => ({ source, has: WWW, destination: `${HOST}${to}`, permanent: true })),
      { source: '/:path*', has: WWW, destination: `${HOST}/:path*`, permanent: true },
      ...RULES.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
};

module.exports = nextConfig;
