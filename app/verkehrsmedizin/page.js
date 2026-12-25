import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'Strassenverkehrsuntersuchung Dübendorf | Verkehrsmedizinische Untersuchung Zürich',
  description:
    'Amtlich anerkannte Strassenverkehrsuntersuchung Dübendorf & verkehrsmedizinische Untersuchung Zürich (Stufen 1–3). Fahreignungsuntersuchung Zürich online buchen!',
  alternates: {
    canonical: 'https://hausarztpraxis-duebendorf.ch/verkehrsmedizin',
  },
  openGraph: {
    title: 'Strassenverkehrsuntersuchung Dübendorf | Verkehrsmedizinische Untersuchung Zürich',
    description:
      'Amtlich anerkannte Strassenverkehrsuntersuchung Dübendorf und verkehrsmedizinische Untersuchung Zürich der Stufen 1, 2 und 3 an der Leepüntstrasse 5. Schnelle Termine.',
    url: 'https://hausarztpraxis-duebendorf.ch/verkehrsmedizin',
    images: [
      {
        url: '/images/services/Fahreignungsabklärung.webp',
        width: 800,
        height: 600,
        alt: 'Verkehrsmedizinische Untersuchung in Dübendorf',
      },
    ],
    type: 'article',
    locale: 'de_CH',
  },
};

export default function VerkehrsmedizinDuebendorfPage() {
  const procedureSchema = {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    '@id': 'https://hausarztpraxis-duebendorf.ch/verkehrsmedizin#procedure',
    name: 'Verkehrsmedizinische Kontrolluntersuchung Stufen 1, 2 und 3',
    description:
      'Behördlich anerkannte verkehrsmedizinische Kontrolluntersuchungen der Stufen 1 bis 3 nach den Richtlinien des Strassenverkehrsamtes für Senioren ab 75, Berufschauffeure und bei behördlichen Auflagen.',
    url: 'https://hausarztpraxis-duebendorf.ch/verkehrsmedizin',
    image: 'https://hausarztpraxis-duebendorf.ch/images/services/Fahreignungsabklärung.webp',
    procedureType: 'http://schema.org/NoninvasiveProcedure',
    provider: {
      '@type': ['MedicalClinic', 'MedicalBusiness'],
      '@id': 'https://hausarztpraxis-duebendorf.ch/#clinic',
      name: 'Hausarztpraxis Dübendorf',
      url: 'https://hausarztpraxis-duebendorf.ch',
      telephone: '+41 44 820 10 20',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Leepüntstrasse 5',
        addressLocality: 'Dübendorf',
        postalCode: '8600',
        addressCountry: 'CH',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Verkehrsmedizinische Untersuchungen & Fahreignung (Stufen 1–3)',
        itemListElement: [
          {
            '@type': 'Offer',
            name: 'Verkehrsmedizinische Untersuchung Stufe 1',
            description: 'Gesetzlich vorgeschriebene verkehrsmedizinische Kontrolluntersuchung alle 2 Jahre für Senioren ab 75 Jahren (Kat. A, A1, B, B1, F, G, M) gemäss SVG.',
            category: 'Verkehrsmedizin',
            url: 'https://hausarztpraxis-duebendorf.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Verkehrsmedizinische Untersuchung Stufe 2',
            description: 'Periodische verkehrsmedizinische Eignungsprüfung der 2. medizinischen Gruppe für Berufschauffeure (LKW Kat. C/C1, Bus Kat. D/D1, Taxi BPT, Ambulanz) gemäss SVG.',
            category: 'Verkehrsmedizin',
            url: 'https://hausarztpraxis-duebendorf.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Verkehrsmedizinische Untersuchung Stufe 3',
            description: 'Spezialisierte verkehrsmedizinische Abklärung bei Vorerkrankungen (Herz, Diabetes, Schlaganfall, Epilepsie) und behördliche Auflagen nach Führerausweisentzug.',
            category: 'Verkehrsmedizin',
            url: 'https://hausarztpraxis-duebendorf.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Fahreignungsuntersuchung',
            description: 'Amtlich anerkannte Beurteilung der Fahreignung nach den Richtlinien des Strassenverkehrsamtes (StVA) und der Schweizerischen Gesellschaft für Rechtsmedizin (SGRM).',
            category: 'Verkehrsmedizin',
            url: 'https://hausarztpraxis-duebendorf.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Strassenverkehrsuntersuchung',
            description: 'Behördliche Kontrolluntersuchung für das Strassenverkehrsamt (StVA Zürich & Schweiz) mit Sehtest, Hörtest, kognitiver Prüfung und Attestausstellung.',
            category: 'Verkehrsmedizin',
            url: 'https://hausarztpraxis-duebendorf.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
          {
            '@type': 'Offer',
            name: 'Ärztliche Untersuchung für den Führerausweis',
            description: 'Offizielle ärztliche Eignungsuntersuchung zur Erteilung, Verlängerung oder Wiedererteilung des Führerausweises bei anerkannten Vertrauensärzten (Dr. Abuawad & Frau Dr. Rodrigues).',
            category: 'Verkehrsmedizin',
            url: 'https://hausarztpraxis-duebendorf.ch/verkehrsmedizin',
            priceCurrency: 'CHF',
          },
        ],
      },
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': 'https://hausarztpraxis-duebendorf.ch/verkehrsmedizin#breadcrumb',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Startseite',
        item: 'https://hausarztpraxis-duebendorf.ch',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Leistungen',
        item: 'https://hausarztpraxis-duebendorf.ch/#services',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Verkehrsmedizin (Stufen 1–3)',
        item: 'https://hausarztpraxis-duebendorf.ch/verkehrsmedizin',
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Führen Sie die Strassenverkehrsuntersuchung Dübendorf und Strassenverkehrsuntersuchung Zürich durch?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja, an der Leepüntstrasse 5 führen wir die amtlich anerkannte Strassenverkehrsuntersuchung Dübendorf für Senioren (Stufe 1), die Strassenverkehrsuntersuchung Stufe 2 Zürich für Berufschauffeure sowie die Strassenverkehrsuntersuchung Stufe 3 Zürich bei Vorerkrankungen und StVA-Auflagen durch.',
        },
      },
      {
        '@type': 'Question',
        name: 'Wo finde ich eine verkehrsmedizinische Untersuchung in meiner Nähe in Dübendorf und Umgebung?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Wenn Sie eine verkehrsmedizinische Untersuchung in meiner Nähe oder eine Fahreignungsuntersuchung Zürich suchen, ist die Hausarztpraxis Dübendorf ideal aus Wallisellen, Stettbach, Schwerzenbach, Fällanden und Zürich erreichbar.',
        },
      },
      {
        '@type': 'Question',
        name: 'Welche Stufen der verkehrsmedizinischen Untersuchung führen Sie in Dübendorf durch?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'In der Hausarztpraxis Dübendorf führen wir amtlich anerkannte verkehrsmedizinische Kontrolluntersuchungen der Stufen 1, 2 und 3 durch: Stufe 1 für Senioren ab 75 Jahren, Stufe 2 für Berufschauffeure (LKW, Bus, Taxi) sowie Stufe 3 bei besonderen medizinischen Vorerkrankungen oder behördlichen Auflagen des Strassenverkehrsamtes.',
        },
      },
      {
        '@type': 'Question',
        name: 'Welche Ärzte sind als Verkehrsmediziner in Dübendorf zugelassen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Die Untersuchungen werden von unseren anerkannten Verkehrsmedizinern Dipl. Arzt Awad Abuawad (Stufen 1–3) und Frau Dr. med. (RO) Saskia Rodriguez (Stufen 1–3) an der Leepüntstrasse 5 durchgeführt.',
        },
      },
      {
        '@type': 'Question',
        name: 'Was muss ich zur verkehrsmedizinischen Fahreignungsabklärung mitbringen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Bitte bringen Sie das originale Aufgebotsformular des Strassenverkehrsamtes, einen amtlichen Lichtbildausweis (ID/Pass), Ihren aktuellen Führerausweis, Ihre Sehhilfe (Brille/Kontaktlinsen inkl. Brillenpass) sowie Ihre aktuelle Medikamentenliste mit.',
        },
      },
      {
        '@type': 'Question',
        name: 'Werden die Untersuchungskosten von der Grundversicherung (KVG) übernommen?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Nein, verkehrsmedizinische Gutachten sind gemäss Schweizer KVG keine Pflichtleistung der Krankenkasse. Die Gebühr ist als Selbstzahlerleistung direkt vor Ort in der Praxis zu entrichten.',
        },
      },
      {
        '@type': 'Question',
        name: 'Können auch Aufgebote anderer Schweizer Kantone bearbeitet werden?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Ja, als offiziell anerkannte Verkehrsmediziner können unsere Ärzte Formulare aller kantonalen Strassenverkehrsämter (z. B. Zürich, Aargau, Schwyz, St. Gallen) prüfen und abstempeln.',
        },
      },
    ],
  };

  return (
    <main role="main" className="duebendorfVmMain">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(procedureSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="pageContainer">
        {/* Navigation Breadcrumb */}
        <div className="navBarBack">
          <Link href="/" className="backLink">
            ← Zurück zur Startseite
          </Link>
          <span className="navDivider">/</span>
          <Link href="/hausarzt-duebendorf" className="backLink">
            Standort Dübendorf
          </Link>
        </div>

        {/* Hero Header */}
        <header className="heroHeader">
          <div className="heroPill">Offizielle StVA Untersuchungsstelle Stufen 1, 2 & 3</div>
          <h1>Strassenverkehrsuntersuchung Dübendorf &amp; Verkehrsmedizinische Untersuchung Zürich (Stufen 1–3)</h1>
          <p className="heroSub">
            Amtlich anerkannte Strassenverkehrsuntersuchung Dübendorf und Fahreignungsuntersuchung Zürich
            für das Strassenverkehrsamt (StVA) an der Leepüntstrasse 5. Gründlich, zeitnah und
            unkompliziert für Senioren, Berufschauffeure und behördliche Stufen 1 bis 3.
          </p>
          <div className="heroActions">
            <a
              href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
              target="_blank"
              rel="noopener noreferrer"
              className="btnPrimary"
            >
              📅 Online-Termin buchen
            </a>
            <a href="tel:+41448201020" className="btnSecondary">
              📞 044 820 10 20
            </a>
          </div>
        </header>

        {/* Vorgeschlagener Webseitentext Banner */}
        <section className="officialAnnouncementSection">
          <div className="officialAnnouncementCard">
            <span className="officialBadge">Offizielle Information der Jerumed-Praxen</span>
            <h2 className="announcementTitle">Verkehrsmedizinische Untersuchungen – Stufe 1, 2 und 3</h2>
            <p className="announcementLead">
              Die Jerumed-Praxen bieten verkehrsmedizinische Fahreignungsuntersuchungen und Strassenverkehrsuntersuchungen der Stufen 1, 2 und 3 an fünf zentralen Praxisstandorten im Kanton Zürich an:
            </p>
            <ul className="announcementList" style={{ margin: '14px 0 18px 20px', lineHeight: '1.9', color: '#1b424a', fontSize: '1.02rem' }}>
              <li><strong>Strassenverkehrsuntersuchung Dübendorf</strong> – Hausarztpraxis Dübendorf (Leepüntstrasse 5, 8600 Dübendorf)</li>
              <li><strong>Verkehrsmedizin Stufe 3 Altstetten</strong> – Hausarztpraxis Zürich Altstetten (Badenerstrasse 621, 8048 Zürich)</li>
              <li><strong>Verkehrsmedizin Stufe 3 Seefeld</strong> – Hausarztpraxis am Seefeld (Seefeldstrasse 187, 8008 Zürich)</li>
              <li><strong>Verkehrsmedizin Stufe 3 felsenau</strong> – Praxis Felsenau (Rosenthalstrasse 7a, 8636 Wald ZH)</li>
              <li><strong>Strassenverkehrsuntersuchung winterthur</strong> – Hausarztpraxis Winterthur (Eichgutstrasse 1, 8400 Winterthur)</li>
            </ul>
            <p className="announcementLead">
              Die Untersuchungen erfolgen durch entsprechend anerkannte Ärzte, darunter <strong>Dipl. Arzt Awad Abuawad</strong> und <strong>Frau Dr. med. (RO) Saskia Rodriguez</strong>.
            </p>
            <p className="announcementLead">
              Patientinnen und Patienten können ihren Termin am gewünschten Standort vereinbaren.
            </p>
            <div style={{ marginTop: 20 }}>
              <a
                href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                target="_blank"
                rel="noopener noreferrer"
                className="btnPrimary"
                style={{ display: 'inline-flex', padding: '14px 26px', textDecoration: 'none' }}
              >
                📅 Jetzt Termin für Ihre verkehrsmedizinische Untersuchung buchen
              </a>
            </div>
          </div>
        </section>

        {/* Featured Image */}
        <div className="featureImgCard">
          <Image
            src="/images/services/Fahreignungsabklärung.webp"
            alt="Verkehrsmedizinische Fahreignungsabklärung in Dübendorf"
            width={840}
            height={420}
            priority
            style={{ width: '100%', height: 'auto', maxHeight: 420, objectFit: 'cover', display: 'block' }}
          />
        </div>

        {/* Intro Section */}
        <section className="textSection">
          <h2>Ihre Fahreignungsuntersuchung an der Leepüntstrasse 5 in Dübendorf</h2>
          <p className="leadBody">
            Die verkehrsmedizinische Untersuchung stellt sicher, dass Sie im Strassenverkehr stets sicher
            unterwegs sind – zum Schutz Ihrer eigenen Gesundheit und der anderer Verkehrsteilnehmer. In
            der Hausarztpraxis Dübendorf führen unsere behördlich anerkannten Verkehrsmediziner
            Kontrolluntersuchungen aller gesetzlichen Stufen (1, 2 und 3) nach den verbindlichen Richtlinien
            des Strassenverkehrsamtes und der Schweizerischen Gesellschaft für Rechtsmedizin (SGRM) durch.
          </p>
        </section>

        {/* The 3 Examination Levels */}
        <section className="textSection">
          <h2>Die drei gesetzlichen Untersuchungsstufen im Überblick</h2>
          <div className="levelsGrid">
            <div className="levelCard">
              <span className="levelBadge">Stufe 1</span>
              <h3>Senioren ab 75 Jahren (Private Kategorien)</h3>
              <p>
                Gesetzlich vorgeschriebene Kontrolluntersuchung alle 2 Jahre für Seniorinnen und Senioren
                ab dem 75. Lebensjahr gemäss Strassenverkehrsgesetz (SVG).
              </p>
              <ul className="levelList">
                <li>Führerausweis-Kategorien: A, A1, B, B1, F, G, M (PW und Motorräder).</li>
                <li>Prüfung von Sehschärfe, Gesichtsfeld, Gehör und Beweglichkeit.</li>
                <li>Kardiovaskuläre Untersuchung, Reflexe und geistige Vitalität.</li>
                <li>Ausstellung des offiziellen Zeugnisses für das Strassenverkehrsamt.</li>
              </ul>
            </div>

            <div className="levelCard">
              <span className="levelBadge">Stufe 2</span>
              <h3>Strassenverkehrsuntersuchung Stufe 2 Zürich &amp; Dübendorf</h3>
              <p>
                Verpflichtende verkehrsmedizinische Eignungsprüfungen der 2. medizinischen Gruppe für
                gewerbsmässige Chauffeure und Berufslenker im Rahmen der Strassenverkehrsuntersuchung Stufe 2 Zürich.
              </p>
              <ul className="levelList">
                <li>Lastwagen (Kat. C, C1) und Busse / Reisecars (Kat. D, D1).</li>
                <li>Gewerbsmässiger Personentransport (BPT / Taxi) und Ambulanzfahrer.</li>
                <li>Prüfung in 5-Jahres-Intervallen (bzw. ab 50 Jahren alle 3 Jahre).</li>
                <li>Urin-Schnelltests und In-House Laboranalysen vor Ort.</li>
              </ul>
            </div>

            <div className="levelCard">
              <span className="levelBadge">Stufe 3</span>
              <h3>Strassenverkehrsuntersuchung Stufe 3 Zürich &amp; Dübendorf</h3>
              <p>
                Fundierte verkehrsmedizinische Begutachtungen im Rahmen der Strassenverkehrsuntersuchung Stufe 3 Zürich bei besonderen gesundheitlichen
                Fragestellungen, Vorerkrankungen oder nach amtlichem Führerausweisentzug.
              </p>
              <ul className="levelList">
                <li>Untersuchung nach Herzinfarkt, Bypass-Operation oder Schlaganfall.</li>
                <li>Beurteilung bei Diabetes mellitus (Hypoglykämierisiko) oder Epilepsie.</li>
                <li>Fahreignung bei neurologischen oder kognitiven Einschränkungen.</li>
                <li>Amtliche Wiederzulassungsabklärungen nach Ausweisentzug.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Examining Doctors */}
        <section className="textSection">
          <h2>Ihre anerkannten Verkehrsmediziner in Dübendorf</h2>
          <p style={{ color: '#4b5563', marginBottom: 24 }}>
            In unserer Praxis an der Leepüntstrasse 5 werden die Untersuchungen ausschliesslich durch
            behördlich anerkannte Ärztinnen und Ärzte durchgeführt:
          </p>
          <div className="doctorsGrid">
            {/* Doctor 1 */}
            <div className="docCard">
              <div className="docImgWrap">
                <Image
                  src="/images/team/Dr. Awad.webp"
                  alt="Dipl. Arzt Awad Abuawad – Anerkannter Verkehrsmediziner Dübendorf"
                  width={140}
                  height={140}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="docContent">
                <span className="docStufeTag">Anerkannter Verkehrsmediziner Stufen 1–3</span>
                <h3>Dipl. Arzt Awad Abuawad</h3>
                <p className="docSub">Leitender Arzt & Allgemeinmediziner FMH</p>
                <p className="docText">
                  Behördlich anerkannter Vertrauensarzt für verkehrsmedizinische Fahreignungsuntersuchungen
                  der Stufen 1 bis 3 für das Strassenverkehrsamt des Kantons Zürich sowie alle weiteren
                  Schweizer Kantone.
                </p>
                <Link href="/team/awad-abuawad" className="docLink">
                  Profil von Dr. Abuawad →
                </Link>
              </div>
            </div>

            {/* Doctor 2 */}
            <div className="docCard">
              <div className="docImgWrap">
                <Image
                  src="/images/team/Dr. Saskia.webp"
                  alt="Dr. med. (RO) Saskia Rodriguez – Behördlich anerkannte Verkehrsmedizinerin Dübendorf"
                  width={140}
                  height={140}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div className="docContent">
                <span className="docStufeTag">Anerkannte Verkehrsmedizinerin Stufen 1–3</span>
                <h3>Dr. med. (RO) Saskia Rodriguez</h3>
                <p className="docSub">Diplomierte Ärztin für Allgemeinmedizin</p>
                <p className="docText">
                  Behördlich anerkannte Verkehrsmedizinerin der Stufen 1, 2 und 3. Erfahren in der
                  einfühlsamen Untersuchung von Seniorinnen und Senioren sowie der präventiven
                  Mobilitätsberatung.
                </p>
                <Link href="/team/saskia-rodriguez" className="docLink">
                  Profil von Dr. Rodriguez →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Location & Booking Box */}
        <section className="textSection">
          <h2>Verkehrsmedizinische Untersuchung in meiner Nähe – Standort Dübendorf</h2>
          <p style={{ color: '#4b5563', marginBottom: 20, fontSize: '1.05rem', lineHeight: '1.6' }}>
            Wer eine behördlich anerkannte verkehrsmedizinische Untersuchung in meiner Nähe oder eine Fahreignungsuntersuchung Zürich sucht, erreicht unsere Praxis an der Leepüntstrasse 5 in Dübendorf rasch und bequem aus Wallisellen, Stettbach, Zürich-Schwamendingen, Fällanden, Schwerzenbach und Volketswil.
          </p>
          <div className="locationFlex">
            <div className="addressCard">
              <div className="infoBlock">
                <strong>📍 Praxisadresse:</strong>
                <p>Hausarztpraxis Dübendorf</p>
                <p>Leepüntstrasse 5, CH-8600 Dübendorf</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>
                  (Zentral gelegen in Dübendorf nahe Bahnhof und Stettbach)
                </p>
                <a
                  href="https://maps.google.com/?q=Leepuntstrasse+5+8600+Dübendorf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="coloredLink"
                >
                  In Google Maps planen →
                </a>
              </div>

              <div className="infoBlock">
                <strong>📞 Telefon & Auskunft:</strong>
                <p>
                  <a href="tel:+41448201020" className="largePhone">
                    044 820 10 20
                  </a>
                </p>
              </div>

              <div className="infoBlock">
                <strong>⏰ Öffnungszeiten:</strong>
                <p>Mo, Di, Do, Sa: 09:00–13:00 & 14:00–18:00</p>
                <p style={{ fontSize: '0.85rem', color: '#6b7280' }}>Mittwoch & Freitag geschlossen</p>
              </div>

              <div className="infoBlock">
                <strong>✉️ E-Mail:</strong>
                <p>
                  <a href="mailto:praxis-duebendorf@hin.ch" className="coloredLink">
                    praxis-duebendorf@hin.ch
                  </a>
                </p>
              </div>
            </div>

            {/* Booking Box */}
            <div className="bookingPanel">
              <span className="panelBadge">Online-Terminbuchung</span>
              <h3>Termin für die Fahreignungsprüfung reservieren</h3>
              <p>
                Wählen Sie Ihren Wunschtermin unkompliziert online. Schnelle Bestätigung per SMS und
                keine langen Wartezeiten.
              </p>
              <div className="panelBtns">
                <a
                  href="https://app.arzt-direkt.de/hausarztpraxis-zuerich/booking"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btnPanelPrimary"
                >
                  📅 Online Termin buchen
                </a>
                <a href="tel:+41448201020" className="btnPanelSecondary">
                  📞 Telefon: 044 820 10 20
                </a>
              </div>
              <p className="panelGuarantee">
                ✓ Schnelle Terminvergabe • Kurze Wartezeiten vor Ort • Alle Kantone
              </p>
            </div>
          </div>
        </section>

        {/* Checklist */}
        <section className="textSection">
          <h2>Checkliste für Ihren Untersuchungstermin</h2>
          <div className="checklistCard">
            <ul className="checkItems">
              <li>
                <strong>Offizielles StVA-Aufgebot:</strong> Das Ihnen postalisch zugestellte
                Untersuchungsformular im Original.
              </li>
              <li>
                <strong>Amtlicher Lichtbildausweis:</strong> Gültige Identitätskarte (ID) oder Schweizer
                Pass.
              </li>
              <li>
                <strong>Aktueller Führerausweis:</strong> Zur Einsichtnahme vor Ort.
              </li>
              <li>
                <strong>Sehhilfen & Brillenpass:</strong> Ihre Brille oder Kontaktlinsen inklusive des
                aktuellen Brillenpasses oder augenärztlichen Berichts.
              </li>
              <li>
                <strong>Medikamentenliste:</strong> Aufstellung aller regelmässig eingenommenen
                Medikamente.
              </li>
            </ul>
          </div>
        </section>

        {/* Section: Untersuchungsablauf */}
        <section className="textSection">
          <h2>Untersuchungsablauf – Schritt für Schritt zu Ihrem Zeugnis</h2>
          <div className="stepsGrid">
            <div className="stepCard">
              <div className="stepNumber">01</div>
              <h3>Empfang & Anamnese</h3>
              <p>
                Prüfung Ihrer mitgebrachten Dokumente (Aufgebotsformular, ID, Führerausweis) und
                Erfassung Ihrer gesundheitlichen Vorgeschichte sowie Medikation.
              </p>
            </div>
            <div className="stepCard">
              <div className="stepNumber">02</div>
              <h3>Seh- und Hörtest</h3>
              <p>
                Standardisierte Prüfung von Sehschärfe (mit/ohne Sehhilfe), Gesichtsfeld,
                Dämmerungssehen und Gehör gemäss den gesetzlichen Anforderungen der jeweiligen Stufe.
              </p>
            </div>
            <div className="stepCard">
              <div className="stepNumber">03</div>
              <h3>Körperliche & kognitive Prüfung</h3>
              <p>
                Blutdruckmessung, kardiovaskulärer Check, Prüfung von Reflexen, Motorik, Gleichgewicht
                und Orientierungs- bzw. Reaktionsfähigkeit.
              </p>
            </div>
            <div className="stepCard">
              <div className="stepNumber">04</div>
              <h3>Attest & StVA-Freigabe</h3>
              <p>
                Besprechung des Befunds, direktes Ausfüllen und Abstempeln Ihres amtlichen Zeugnisses
                für das Strassenverkehrsamt ohne Verzögerung.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="textSection">
          <h2>Häufig gestellte Fragen (FAQ)</h2>
          <div className="faqList">
            <div className="faqCard">
              <h4>Führen Sie die Strassenverkehrsuntersuchung Dübendorf und Strassenverkehrsuntersuchung Zürich durch?</h4>
              <p>
                Ja. An der Leepüntstrasse 5 führen wir die amtlich anerkannte Strassenverkehrsuntersuchung Dübendorf für Senioren (Stufe 1), die Strassenverkehrsuntersuchung Stufe 2 Zürich für Berufschauffeure sowie die Strassenverkehrsuntersuchung Stufe 3 Zürich bei behördlichen Auflagen oder Vorerkrankungen durch.
              </p>
            </div>
            <div className="faqCard">
              <h4>Wo finde ich eine verkehrsmedizinische Untersuchung in meiner Nähe in Dübendorf?</h4>
              <p>
                Wenn Sie eine behördlich anerkannte verkehrsmedizinische Untersuchung in meiner Nähe oder eine Fahreignungsuntersuchung Zürich suchen, bietet die Hausarztpraxis Dübendorf zeitnahe Online-Termine mit minimalen Wartezeiten und direkter Zeugnisausstellung.
              </p>
            </div>
            <div className="faqCard">
              <h4>Ab welchem Alter gilt die Senioren-Kontrolluntersuchung?</h4>
              <p>
                Im Kanton Zürich und schweizweit gilt die Altersgrenze von 75 Jahren. Sie erhalten das
                Aufgebot automatisch per Post mit einer gesetzlichen Frist.
              </p>
            </div>
            <div className="faqCard">
              <h4>Wer übernimmt die Kosten der Untersuchung?</h4>
              <p>
                Verkehrsmedizinische Untersuchungen sind gemäss KVG nicht kassenpflichtig und müssen privat
                beglichen werden. Die Abrechnung erfolgt transparent vor Ort.
              </p>
            </div>
            <div className="faqCard">
              <h4>Können auch Aufgebote aus Nachbarkantonen bearbeitet werden?</h4>
              <p>
                Ja, als behördlich anerkannte Verkehrsmediziner können unsere Ärzte Formulare aller
                Schweizer Strassenverkehrsämter abstempeln und weiterleiten.
              </p>
            </div>
          </div>
        </section>

        {/* Related Services */}
        <section className="textSection">
          <h2>Weitere medizinische Leistungen in Dübendorf</h2>
          <div className="relatedServicesGrid">
            <Link href="/leistungen/check-ups" className="relatedCard">
              <h4>Gesundheits-Check-ups</h4>
              <p>Präventive Ganzkörper-Checks und individuelle Vorsorgeanalysen.</p>
            </Link>
            <Link href="/leistungen/herzuntersuchung" className="relatedCard">
              <h4>Herzuntersuchung (EKG)</h4>
              <p>Kardiologische Abklärungen, Ruhe-EKG und Herz-Kreislauf-Diagnostik.</p>
            </Link>
            <Link href="/leistungen/akutsprechstunde" className="relatedCard">
              <h4>Akutsprechstunde</h4>
              <p>Rasche medizinische Versorgung nach Termin in Dübendorf.</p>
            </Link>
            <Link href="/leistungen/labor" className="relatedCard">
              <h4>In-House Praxislabor</h4>
              <p>Sofortige Blutanalyse und Laborwerte direkt in der Praxis.</p>
            </Link>
          </div>
        </section>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .duebendorfVmMain {
          font-family: var(--font-inter, -apple-system, BlinkMacSystemFont, sans-serif);
          color: #1f2937;
          background: #ffffff;
          min-height: 100vh;
          padding: 40px 20px 80px;
        }
        .pageContainer {
          max-width: 900px;
          margin: 0 auto;
        }
        .navBarBack {
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .backLink {
          color: #005b4f;
          text-decoration: none;
          font-weight: 700;
          font-size: 14.5px;
        }
        .navDivider {
          color: #9ca3af;
        }
        .heroHeader {
          margin-bottom: 32px;
        }
        .heroPill {
          display: inline-block;
          background: #e6f4f2;
          border: 1px solid #b2ded8;
          color: #005b4f;
          font-size: 13px;
          font-weight: 800;
          padding: 4px 14px;
          border-radius: 999px;
          text-transform: uppercase;
          margin-bottom: 16px;
        }
        .heroHeader h1 {
          font-family: var(--font-dm-serif, serif);
          font-size: clamp(28px, 4vw, 42px);
          color: #005b4f;
          line-height: 1.2;
          margin-bottom: 16px;
        }
        .heroSub {
          font-size: 1.15rem;
          line-height: 1.7;
          color: #4b5563;
          margin-bottom: 24px;
        }
        .heroActions {
          display: flex;
          gap: 14px;
          flex-wrap: wrap;
        }
        .btnPrimary {
          background: #005b4f;
          color: white;
          padding: 12px 24px;
          border-radius: 6px;
          font-weight: 700;
          text-decoration: none;
        }
        .btnSecondary {
          background: white;
          color: #005b4f;
          border: 1px solid #005b4f;
          padding: 12px 22px;
          border-radius: 6px;
          font-weight: 700;
          text-decoration: none;
        }
        .featureImgCard {
          border-radius: 12px;
          overflow: hidden;
          margin: 24px 0 40px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        }
        .textSection {
          margin-bottom: 48px;
        }
        .textSection h2 {
          font-size: clamp(22px, 3vw, 28px);
          color: #005b4f;
          font-family: var(--font-dm-serif, serif);
          margin-bottom: 16px;
        }
        .leadBody {
          font-size: 1.1rem;
          line-height: 1.75;
          color: #374151;
        }
        .levelsGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }
        .levelCard {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 24px 20px;
        }
        .levelBadge {
          display: inline-block;
          background: #005b4f;
          color: white;
          font-size: 12px;
          font-weight: 800;
          padding: 3px 10px;
          border-radius: 4px;
          margin-bottom: 12px;
        }
        .levelCard h3 {
          font-size: 18px;
          color: #005b4f;
          margin-bottom: 10px;
        }
        .levelCard p {
          font-size: 14px;
          line-height: 1.55;
          color: #4b5563;
          margin-bottom: 14px;
        }
        .levelList {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .levelList li {
          font-size: 13.5px;
          line-height: 1.5;
          color: #374151;
          margin-bottom: 8px;
          padding-left: 20px;
          position: relative;
        }
        .levelList li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #005b4f;
          font-weight: 800;
        }
        .doctorsGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 20px;
        }
        .docCard {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 20px;
          display: flex;
          gap: 16px;
          align-items: center;
        }
        .docImgWrap {
          width: 90px;
          height: 90px;
          border-radius: 50%;
          overflow: hidden;
          flex-shrink: 0;
          border: 3px solid #b2ded8;
        }
        .docContent {
          flex: 1;
        }
        .docStufeTag {
          font-size: 11.5px;
          font-weight: 700;
          color: #005b4f;
          text-transform: uppercase;
        }
        .docContent h3 {
          font-size: 18px;
          color: #111827;
          margin: 4px 0 2px;
        }
        .docSub {
          font-size: 13px;
          color: #6b7280;
          margin-bottom: 8px;
        }
        .docText {
          font-size: 13px;
          line-height: 1.5;
          color: #4b5563;
          margin-bottom: 8px;
        }
        .docLink {
          color: #005b4f;
          font-weight: 600;
          font-size: 13px;
          text-decoration: none;
        }
        .locationFlex {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 24px;
        }
        @media (max-width: 720px) {
          .locationFlex {
            grid-template-columns: 1fr;
          }
        }
        .addressCard {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 24px;
        }
        .infoBlock {
          margin-bottom: 18px;
        }
        .infoBlock:last-child {
          margin-bottom: 0;
        }
        .infoBlock strong {
          display: block;
          margin-bottom: 4px;
          color: #111827;
        }
        .largePhone {
          color: #005b4f;
          font-size: 1.25rem;
          font-weight: 800;
          text-decoration: none;
        }
        .coloredLink {
          color: #005b4f;
          font-weight: 600;
          text-decoration: none;
        }
        .bookingPanel {
          background: linear-gradient(135deg, #e6f4f2, #f0faf9);
          border: 1px solid #b2ded8;
          border-radius: 10px;
          padding: 28px 22px;
          text-align: center;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .panelBadge {
          align-self: center;
          background: #005b4f;
          color: white;
          font-size: 11px;
          font-weight: 800;
          padding: 3px 10px;
          border-radius: 20px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .bookingPanel h3 {
          font-size: 20px;
          color: #005b4f;
          margin-bottom: 10px;
        }
        .bookingPanel p {
          font-size: 13.5px;
          line-height: 1.55;
          color: #4b5563;
          margin-bottom: 18px;
        }
        .panelBtns {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .btnPanelPrimary {
          background: #005b4f;
          color: white;
          padding: 12px;
          border-radius: 6px;
          font-weight: 700;
          text-decoration: none;
        }
        .btnPanelSecondary {
          background: white;
          color: #005b4f;
          border: 1px solid #b2ded8;
          padding: 11px;
          border-radius: 6px;
          font-weight: 700;
          text-decoration: none;
        }
        .panelGuarantee {
          margin-top: 14px;
          font-size: 12px;
          color: #6b7280;
        }
        .checklistCard {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 24px;
        }
        .checkItems {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .checkItems li {
          font-size: 14px;
          line-height: 1.6;
          margin-bottom: 12px;
          padding-left: 24px;
          position: relative;
          color: #374151;
        }
        .checkItems li::before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #005b4f;
          font-weight: 800;
        }
        .faqList {
          display: grid;
          gap: 16px;
        }
        .faqCard {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 20px;
        }
        .faqCard h4 {
          font-size: 16px;
          color: #005b4f;
          margin-bottom: 8px;
        }
        .faqCard p {
          font-size: 14px;
          line-height: 1.6;
          color: #4b5563;
        }
        .relatedServicesGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }
        .relatedCard {
          background: #f9fafb;
          border: 1px solid #e5e7eb;
          border-radius: 8px;
          padding: 16px;
          text-decoration: none;
          color: inherit;
          transition: border-color 0.2s, transform 0.2s;
        }
        .relatedCard:hover {
          border-color: #005b4f;
          transform: translateY(-2px);
        }
        .relatedCard h4 {
          font-size: 15px;
          color: #005b4f;
          margin-bottom: 6px;
        }
        .relatedCard p {
          font-size: 13px;
          color: #6b7280;
          line-height: 1.4;
        }
        .officialAnnouncementSection {
          margin-bottom: 32px;
        }
        .officialAnnouncementCard {
          background: linear-gradient(135deg, rgba(0, 91, 79, 0.08), rgba(0, 150, 136, 0.04));
          border: 1.5px solid rgba(0, 91, 79, 0.3);
          border-radius: 12px;
          padding: 30px 24px;
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.03);
        }
        .officialBadge {
          display: inline-block;
          background: #005b4f;
          color: #e6fffa;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          padding: 4px 12px;
          border-radius: 999px;
          margin-bottom: 14px;
        }
        .announcementTitle {
          font-size: clamp(22px, 3vw, 28px);
          font-weight: 800;
          color: #005b4f;
          margin-bottom: 16px;
          line-height: 1.3;
        }
        .announcementLead {
          font-size: 16px;
          line-height: 1.65;
          color: #374151;
          margin-bottom: 12px;
        }
        .stepsGrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 20px;
          margin-top: 20px;
        }
        .stepCard {
          background: #ffffff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 24px 20px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .stepCard:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
        }
        .stepNumber {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(0, 91, 79, 0.15);
          color: #005b4f;
          font-weight: 800;
          font-size: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
        }
        .stepCard h3 {
          font-size: 17px;
          font-weight: 700;
          color: #005b4f;
          margin-bottom: 8px;
        }
        .stepCard p {
          font-size: 13.5px;
          line-height: 1.55;
          color: #4b5563;
        }
      ` }} />
    </main>
  );
}

