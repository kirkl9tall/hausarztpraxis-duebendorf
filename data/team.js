/* Doctors: name, title, languages and text exactly as approved by the practice.
   "title" gets " | <name of the practice>" added on the page. Server components only. */
export const TEAM = [
  {
    "slug": "awad-abuawad",
    "name": "Dipl. Arzt Awad Abuawad",
    "role": "Praktischer Arzt",
    "photo": "/images/team/awad-abuawad.webp",
    "languages": "Deutsch, Arabisch",
    "bio": "Awad Abuawad ist Praktischer Arzt mit eidgenössischem Weiterbildungstitel und leitet gemeinsam mit Dr. med. (RO) Saskia Rodriguez die Praxen Jerumed. Sein Staatsexamen hat er 2014 in Deutschland abgelegt; es ist seit 2016 in der Schweiz anerkannt. Er besitzt zudem den Fähigkeitsausweis Praxislabor (KHM). Als Hausarzt ist er erste Anlaufstelle bei akuten und chronischen Beschwerden, in der Vorsorge und bei der Koordination mit Fachärztinnen und Fachärzten. Sprachen: Deutsch, Arabisch.",
    "title": "Dipl. Arzt Awad Abuawad",
    "metaDesc": "Dipl. Arzt Awad Abuawad, Praktischer Arzt in Dübendorf: akute und chronische Beschwerden, Vorsorge. Deutsch und Arabisch. Sprechstunde nur mit Termin.",
    "serviceSlugs": [
      "akutsprechstunde",
      "chronische-krankheiten",
      "check-ups",
      "labor",
      "verkehrsmedizin"
    ]
  },
  {
    "slug": "saskia-rodriguez",
    "name": "Dr. med. (RO) Saskia Rodriguez",
    "role": "Praktische Ärztin",
    "photo": "/images/team/saskia-rodriguez.webp",
    "languages": "Deutsch, Spanisch, Englisch, Französisch, Rumänisch",
    "bio": "Dr. med. (RO) Saskia Rodriguez ist Praktische Ärztin mit eidgenössischem Weiterbildungstitel und leitet gemeinsam mit Awad Abuawad die Praxen Jerumed. Ihr Staatsexamen hat sie 2015 in Rumänien abgelegt; es ist seit 2017 in der Schweiz anerkannt. Sie besitzt zudem den Fähigkeitsausweis Praxislabor (KHM). Sie betreut Patientinnen und Patienten jeden Alters – bei akuten Beschwerden, chronischen Krankheiten und in der Vorsorge. Sprachen: Deutsch, Spanisch, Englisch, Französisch, Rumänisch.",
    "title": "Dr. med. (RO) Saskia Rodriguez",
    "metaDesc": "Dr. med. (RO) Saskia Rodriguez, Praktische Ärztin in Dübendorf: akute und chronische Krankheiten, Vorsorge. Fünf Sprachen, Sprechstunde nur mit Termin.",
    "serviceSlugs": [
      "akutsprechstunde",
      "chronische-krankheiten",
      "check-ups",
      "labor"
    ]
  }
];

/* The same questions on every profile */
export const DOCTOR_FAQ = [
  {
    q: 'Wie buche ich einen Termin?',
    a: 'Online oder während der Öffnungszeiten unter 044 820 10 20. Wir arbeiten nur mit Termin.',
  },
  {
    q: 'Bezahlt die Krankenkasse die Behandlung?',
    a: 'Ärztlich notwendige Behandlungen werden nach dem Tarif TARDOC über die Grundversicherung abgerechnet; Sie bezahlen Franchise und Selbstbehalt. Leistungen auf Wunsch sind selbst zu bezahlen, wir informieren Sie vorher.',
  },
];
