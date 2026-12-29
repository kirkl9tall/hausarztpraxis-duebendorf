/* Questions of the homepage: the one source for the visible list and the FAQPage JSON-LD.
   The wording is approved by the practice, so do not rephrase it here. */

export const HOME_FAQ = [
  {
    "q": "Nehmen Sie neue Patientinnen und Patienten auf?",
    "a": "Ja. Die Hausarztpraxis Dübendorf nimmt neue Patientinnen und Patienten jeden Alters auf. Einen Termin buchen Sie online oder unter 044 820 10 20."
  },
  {
    "q": "Brauche ich für jeden Besuch einen Termin?",
    "a": "Ja, wir arbeiten nur mit Termin – so bleiben die Wartezeiten kurz. Die Praxis ist Montag, Dienstag, Donnerstag und Samstag geöffnet. Online können Sie rund um die Uhr buchen."
  },
  {
    "q": "Haben Sie auch am Samstag Sprechstunde?",
    "a": "Ja. Am Samstag sind wir von 09:00 bis 13:00 und von 14:00 bis 18:00 Uhr mit Termin für Sie da – praktisch, wenn Sie unter der Woche arbeiten."
  },
  {
    "q": "Die Praxis ist am Mittwoch und Freitag geschlossen. Wohin kann ich mich wenden?",
    "a": "Ausserhalb der Öffnungszeiten hilft das AERZTEFON des Kantons Zürich unter 0800 33 66 55 (gratis, rund um die Uhr). Bei Lebensgefahr wählen Sie 144."
  },
  {
    "q": "Ich bin plötzlich krank. Bekomme ich kurzfristig einen Termin?",
    "a": "Rufen Sie uns an: Bei akuten Beschwerden suchen wir einen Termin so rasch wie möglich, wenn möglich am selben Tag."
  },
  {
    "q": "Welche Krankenkassen und Versicherungsmodelle akzeptieren Sie?",
    "a": "Wir rechnen mit allen Schweizer Krankenkassen über die Grundversicherung ab. Haben Sie ein Hausarzt-, HMO- oder Telmed-Modell, prüfen Sie bitte vor dem ersten Termin, ob unsere Praxis auf der Liste Ihrer Krankenkasse steht."
  },
  {
    "q": "Was kostet eine Konsultation?",
    "a": "Hausärztliche Leistungen werden nach dem Tarif TARDOC über die Grundversicherung abgerechnet; Sie bezahlen Franchise und Selbstbehalt. Einige Leistungen zahlt die Grundversicherung nicht, zum Beispiel bestimmte Check-ups, verkehrsmedizinische Untersuchungen oder Longevity-Behandlungen. Wir informieren Sie vorher über die Kosten."
  },
  {
    "q": "Was muss ich zum ersten Termin mitbringen?",
    "a": "Ihre Versichertenkarte, eine Liste Ihrer Medikamente, Ihren Impfausweis und – falls vorhanden – Berichte oder Laborresultate früherer Ärztinnen und Ärzte."
  },
  {
    "q": "Welche Untersuchungen machen Sie direkt in der Praxis?",
    "a": "Im Praxislabor untersuchen wir Blut und Urin; viele Resultate liegen noch während der Konsultation vor. Zudem machen wir EKG und Lungenfunktionstests (Spirometrie). Für Röntgenbilder melden wir Sie direkt bei einem Radiologie-Institut an."
  },
  {
    "q": "Kann ich meine Medikamente direkt in der Praxis beziehen?",
    "a": "Ja. Verordnete Medikamente erhalten Sie in der Regel direkt aus unserer Praxisapotheke, ohne Umweg über eine Apotheke."
  },
  {
    "q": "Welche Sprachen sprechen Sie?",
    "a": "Deutsch, Englisch, Arabisch, Französisch, Spanisch und Rumänisch – je nach Ärztin oder Arzt."
  },
  {
    "q": "Wie komme ich zur Praxis?",
    "a": "Sie finden uns an der Leepüntstrasse 5 in 8600 Dübendorf."
  }
];

export const homeAnswer = (q) => {
  const found = HOME_FAQ.find((f) => f.q === q);
  if (!found) throw new Error(`Question not found: ${q}`);
  return found.a;
};
